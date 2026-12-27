const USERNAME = "sonalsai";
const FIRST_YEAR = 2008;
const FRESH_MS = 15 * 60 * 1000;
const STILL_USABLE_MS = 24 * 60 * 60 * 1000;

const QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionYears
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

const cache = new Map();
export const clearContributionCache = () => cache.clear();

/** The last 365 days, or one calendar year. GitHub allows at most a year at a time. Null if the year makes no sense. */
export const resolveDateRange = (year, now) => {
  const today = new Date(now);
  today.setUTCHours(23, 59, 59, 999);

  if (year === "recent") {
    const from = new Date(now);
    from.setUTCDate(from.getUTCDate() - 364);
    from.setUTCHours(0, 0, 0, 0);
    return { from, to: today };
  }

  if (!/^\d{4}$/.test(year) || year < FIRST_YEAR || year > now.getUTCFullYear()) return null;
  const yearEnd = new Date(`${year}-12-31T23:59:59.999Z`);
  return { from: new Date(`${year}-01-01T00:00:00.000Z`), to: yearEnd < today ? yearEnd : today };
};

/** GitHub sends the days in date order. */
export const computeContributionMetrics = (weeks) => {
  let activeDays = 0;
  let longestStreak = 0;
  let streak = 0;
  for (const day of weeks.flatMap((week) => week.contributionDays)) {
    streak = day.contributionCount > 0 ? streak + 1 : 0;
    if (streak) activeDays += 1;
    longestStreak = Math.max(longestStreak, streak);
  }
  return { activeDays, longestStreak };
};

const failure = (status, code, message) => ({ status, body: { ok: false, code, message } });

/** Answers from memory for 15 minutes. If GitHub then fails, an answer up to a day old is better than none. */
export const fetchGitHubContributions = async ({
  year = "recent",
  token,
  fetchImpl = fetch,
  now = new Date(),
}) => {
  const range = resolveDateRange(year, now);
  if (!range) return failure(400, "INVALID_RANGE", "The year must be 'recent' or a year on GitHub.");
  if (!token) return failure(503, "GITHUB_TOKEN_MISSING", "GITHUB_TOKEN is not set on the server.");

  const saved = cache.get(year);
  const age = saved ? now - saved.at : Infinity;
  if (age < FRESH_MS) return { status: 200, body: saved.body };

  try {
    const response = await fetchImpl("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "sonalsai-portfolio",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: USERNAME, ...range } }),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

    const { data, errors } = await response.json();
    if (errors?.length) throw new Error(errors[0].message);

    const { contributionYears, contributionCalendar } = data.user.contributionsCollection;
    const { totalContributions, weeks } = contributionCalendar;
    const body = {
      ok: true,
      availableYears: contributionYears,
      totalContributions,
      ...computeContributionMetrics(weeks),
      weeks,
    };
    cache.set(year, { at: now, body });
    return { status: 200, body };
  } catch (error) {
    console.error("GitHub contributions:", error.message);
    if (age < STILL_USABLE_MS) return { status: 200, body: saved.body };
    return failure(502, "GITHUB_UPSTREAM_ERROR", "GitHub could not be reached.");
  }
};
