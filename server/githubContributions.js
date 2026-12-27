export const GITHUB_USERNAME = "sonalsai";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const GITHUB_GRAPHQL_ENDPOINT = "https://api.github.com/graphql";

const CACHE_TTL_MS = 15 * 60 * 1000;
const STALE_MAX_MS = 24 * 60 * 60 * 1000;
const MIN_YEAR = 2008;

const responseCache = new Map();
const inFlightRequests = new Map();

const CONTRIBUTION_QUERY = `
  query GitHubContributionHistory($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      login
      name
      url
      contributionsCollection(from: $from, to: $to) {
        contributionYears
        totalCommitContributions
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              weekday
            }
          }
        }
      }
    }
  }
`;

export const clearContributionCache = () => {
  responseCache.clear();
  inFlightRequests.clear();
};

export const toUtcDateString = (date) => date.toISOString().slice(0, 10);

/**
 * Resolves either a rolling 12-month window (default) or a bounded calendar year
 * compatible with GitHub's GraphQL 1-year contributionsCollection range limit.
 */
export const resolveDateRange = (yearParam, now = new Date()) => {
  const currentYear = now.getUTCFullYear();
  const todayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999)
  );

  if (
    yearParam === undefined ||
    yearParam === null ||
    yearParam === "" ||
    yearParam === "recent" ||
    yearParam === "12m"
  ) {
    // 364 days prior + today spans 365 days safely inside GitHub's 1-year GraphQL window
    const from = new Date(todayUtc.getTime() - 364 * 24 * 60 * 60 * 1000);
    from.setUTCHours(0, 0, 0, 0);

    return {
      key: "recent",
      mode: "rolling",
      year: null,
      label: "LATEST 12 MONTHS",
      fromIso: from.toISOString(),
      toIso: todayUtc.toISOString(),
      fromDate: toUtcDateString(from),
      toDate: toUtcDateString(todayUtc),
      isCurrentPeriod: true,
    };
  }

  const normalized = String(yearParam).trim();
  if (!/^\d{4}$/.test(normalized)) {
    return { error: "Year parameter must be 'recent' or a 4-digit year." };
  }

  const numericYear = Number(normalized);
  if (numericYear < MIN_YEAR || numericYear > currentYear) {
    return { error: `Year must be between ${MIN_YEAR} and ${currentYear}.` };
  }

  const from = new Date(Date.UTC(numericYear, 0, 1, 0, 0, 0, 0));
  const yearEnd = new Date(Date.UTC(numericYear, 11, 31, 23, 59, 59, 999));
  const isCurrentYear = numericYear === currentYear;
  const to = isCurrentYear && todayUtc < yearEnd ? todayUtc : yearEnd;

  return {
    key: String(numericYear),
    mode: "year",
    year: numericYear,
    label: String(numericYear),
    fromIso: from.toISOString(),
    toIso: to.toISOString(),
    fromDate: toUtcDateString(from),
    toDate: toUtcDateString(to),
    isCurrentPeriod: isCurrentYear,
  };
};

/**
 * Computes longest and current/period-end contribution streaks from daily calendar counts.
 * Uses total daily GitHub contributions across each day <= cutoff date.
 */
export const computeContributionMetrics = (weeks, { todayIso, isCurrentPeriod }) => {
  const days = (weeks || [])
    .flatMap((week) => week?.contributionDays || [])
    .filter((day) => day?.date && day.date <= todayIso)
    .sort((a, b) => a.date.localeCompare(b.date));

  let activeDays = 0;
  let longestDays = 0;
  let longestStart = null;
  let longestEnd = null;
  let runningDays = 0;
  let runningStart = null;

  for (const day of days) {
    if (day.contributionCount > 0) {
      activeDays += 1;
      if (runningDays === 0) runningStart = day.date;
      runningDays += 1;
      if (runningDays >= longestDays) {
        longestDays = runningDays;
        longestStart = runningStart;
        longestEnd = day.date;
      }
    } else {
      runningDays = 0;
      runningStart = null;
    }
  }

  let currentDays = 0;
  let currentStart = null;
  let currentEnd = null;
  let currentStatus = "inactive";

  if (days.length > 0) {
    let endIndex = days.length - 1;
    // On an active/current period, preserve an ongoing streak if today has 0 commits so far
    if (
      isCurrentPeriod &&
      days[endIndex].date === todayIso &&
      days[endIndex].contributionCount === 0 &&
      endIndex > 0 &&
      days[endIndex - 1].contributionCount > 0
    ) {
      endIndex -= 1;
      currentStatus = "active_yesterday";
    } else if (days[endIndex].contributionCount > 0) {
      currentStatus = isCurrentPeriod ? "active_today" : "period_end";
    }

    if (days[endIndex].contributionCount > 0) {
      currentEnd = days[endIndex].date;
      let idx = endIndex;
      while (idx >= 0 && days[idx].contributionCount > 0) {
        currentDays += 1;
        currentStart = days[idx].date;
        idx -= 1;
      }
    }
  }

  return {
    dayCount: days.length,
    activeDays,
    streaks: {
      current: {
        days: currentDays,
        startDate: currentStart,
        endDate: currentEnd,
        status: currentStatus,
      },
      longest: {
        days: longestDays,
        startDate: longestStart,
        endDate: longestEnd,
      },
    },
  };
};

const normalizeLevel = (level) => {
  switch (level) {
    case "FIRST_QUARTILE":
    case "SECOND_QUARTILE":
    case "THIRD_QUARTILE":
    case "FOURTH_QUARTILE":
      return level;
    default:
      return "NONE";
  }
};

export const fetchGitHubContributions = async ({
  yearParam,
  token,
  forceRefresh = false,
  fetchImpl = fetch,
  now = new Date(),
} = {}) => {
  const range = resolveDateRange(yearParam, now);
  if (range.error) {
    return {
      status: 400,
      body: {
        ok: false,
        code: "INVALID_RANGE",
        message: range.error,
        profileUrl: GITHUB_PROFILE_URL,
      },
    };
  }

  if (!token) {
    return {
      status: 503,
      body: {
        ok: false,
        code: "GITHUB_TOKEN_MISSING",
        message:
          "Live GitHub telemetry is unavailable because server GITHUB_TOKEN is not configured.",
        profileUrl: GITHUB_PROFILE_URL,
      },
    };
  }

  const cacheKey = `${GITHUB_USERNAME}:${range.key}`;
  const nowMs = now.getTime();
  const cached = responseCache.get(cacheKey);

  if (!forceRefresh && cached && nowMs - cached.fetchedAtMs < CACHE_TTL_MS) {
    return {
      status: 200,
      body: {
        ...cached.payload,
        cacheStatus: "HIT",
      },
    };
  }

  if (!forceRefresh && inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  const requestPromise = (async () => {
    try {
      const response = await fetchImpl(GITHUB_GRAPHQL_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/vnd.github+json",
          "User-Agent": "sonalsai-portfolio-telemetry",
        },
        body: JSON.stringify({
          query: CONTRIBUTION_QUERY,
          variables: {
            login: GITHUB_USERNAME,
            from: range.fromIso,
            to: range.toIso,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`GitHub GraphQL returned HTTP ${response.status}`);
      }

      const json = await response.json();
      if (Array.isArray(json?.errors) && json.errors.length > 0) {
        throw new Error(json.errors[0]?.message || "GitHub GraphQL query error");
      }

      const user = json?.data?.user;
      const collection = user?.contributionsCollection;
      const calendar = collection?.contributionCalendar;
      if (!user || !collection || !calendar) {
        throw new Error("GitHub response did not contain contributionsCollection data.");
      }

      const todayIso = toUtcDateString(now);
      const weeks = (calendar.weeks || []).map((week) => ({
        contributionDays: (week?.contributionDays || []).map((day) => ({
          date: day.date,
          contributionCount: Number(day.contributionCount) || 0,
          contributionLevel: normalizeLevel(day.contributionLevel),
          weekday: Number(day.weekday) || 0,
        })),
      }));

      const metrics = computeContributionMetrics(weeks, {
        todayIso: range.isCurrentPeriod ? todayIso : range.toDate,
        isCurrentPeriod: range.isCurrentPeriod,
      });

      const availableYears = [...new Set(collection.contributionYears || [])]
        .filter((y) => Number.isInteger(y))
        .sort((a, b) => b - a);

      const updatedAt = new Date().toISOString();
      const payload = {
        ok: true,
        username: user.login || GITHUB_USERNAME,
        profileUrl: user.url || GITHUB_PROFILE_URL,
        period: {
          key: range.key,
          mode: range.mode,
          year: range.year,
          label: range.label,
          from: range.fromDate,
          to: range.toDate,
          isCurrentPeriod: range.isCurrentPeriod,
        },
        availableYears,
        totalContributions: Number(calendar.totalContributions) || 0,
        totalCommitContributions: Number(collection.totalCommitContributions) || 0,
        restrictedContributionsCount:
          Number(collection.restrictedContributionsCount) || 0,
        activeDays: metrics.activeDays,
        streaks: metrics.streaks,
        weeks,
        updatedAt,
        stale: false,
        cacheStatus: "MISS",
      };

      responseCache.set(cacheKey, { fetchedAtMs: Date.now(), payload });
      return { status: 200, body: payload };
    } catch (err) {
      if (cached && nowMs - cached.fetchedAtMs < STALE_MAX_MS) {
        return {
          status: 200,
          body: {
            ...cached.payload,
            stale: true,
            cacheStatus: "STALE",
          },
        };
      }

      return {
        status: 502,
        body: {
          ok: false,
          code: "GITHUB_UPSTREAM_ERROR",
          message: err?.message || "Failed to load GitHub contributions.",
          profileUrl: GITHUB_PROFILE_URL,
        },
      };
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, requestPromise);
  return requestPromise;
};
