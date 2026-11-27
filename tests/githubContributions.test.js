import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/github-contributions.js";
import {
  clearContributionCache,
  computeContributionMetrics,
  fetchGitHubContributions,
  resolveDateRange,
} from "../server/githubContributions.js";

test("resolveDateRange handles rolling 12 months and historical years cleanly", () => {
  const fixedNow = new Date("2026-11-27T12:00:00Z");
  const rolling = resolveDateRange("recent", fixedNow);
  assert.equal(rolling.mode, "rolling");
  assert.equal(rolling.toDate, "2026-11-27");
  assert.equal(rolling.fromDate, "2025-11-28");
  assert.equal(rolling.isCurrentPeriod, true);

  const hist = resolveDateRange("2024", fixedNow);
  assert.equal(hist.mode, "year");
  assert.equal(hist.year, 2024);
  assert.equal(hist.fromDate, "2024-01-01");
  assert.equal(hist.toDate, "2024-12-31");
  assert.equal(hist.isCurrentPeriod, false);

  const invalid = resolveDateRange("9999", fixedNow);
  assert.ok(invalid.error);
});

test("computeContributionMetrics calculates longest and ongoing yesterday-carried streaks", () => {
  const weeks = [
    {
      contributionDays: [
        { date: "2026-11-21", contributionCount: 2, weekday: 6 },
        { date: "2026-11-22", contributionCount: 4, weekday: 0 },
        { date: "2026-11-23", contributionCount: 1, weekday: 1 },
        { date: "2026-11-24", contributionCount: 0, weekday: 2 },
        { date: "2026-11-25", contributionCount: 3, weekday: 3 },
        { date: "2026-11-26", contributionCount: 5, weekday: 4 },
        { date: "2026-11-27", contributionCount: 0, weekday: 5 },
      ],
    },
  ];

  const metrics = computeContributionMetrics(weeks, {
    todayIso: "2026-11-27",
    isCurrentPeriod: true,
  });

  assert.equal(metrics.activeDays, 5);
  assert.equal(metrics.streaks.longest.days, 3);
  assert.equal(metrics.streaks.longest.startDate, "2026-11-21");
  assert.equal(metrics.streaks.longest.endDate, "2026-11-23");
  assert.equal(metrics.streaks.current.days, 2);
  assert.equal(metrics.streaks.current.status, "active_yesterday");
  assert.equal(metrics.streaks.current.startDate, "2026-11-25");
  assert.equal(metrics.streaks.current.endDate, "2026-11-26");
});

test("fetchGitHubContributions requires server token and caches GraphQL responses", async () => {
  clearContributionCache();

  const missing = await fetchGitHubContributions({ yearParam: "recent", token: "" });
  assert.equal(missing.status, 503);
  assert.equal(missing.body.ok, false);
  assert.equal(missing.body.code, "GITHUB_TOKEN_MISSING");

  let callCount = 0;
  const mockFetch = async () => {
    callCount += 1;
    return {
      ok: true,
      json: async () => ({
        data: {
          user: {
            login: "sonalsai",
            url: "https://github.com/sonalsai",
            contributionsCollection: {
              contributionYears: [2026, 2025],
              totalCommitContributions: 42,
              restrictedContributionsCount: 5,
              contributionCalendar: {
                totalContributions: 50,
                weeks: [
                  {
                    contributionDays: [
                      {
                        date: "2026-11-26",
                        contributionCount: 4,
                        contributionLevel: "THIRD_QUARTILE",
                        weekday: 4,
                      },
                      {
                        date: "2026-11-27",
                        contributionCount: 2,
                        contributionLevel: "SECOND_QUARTILE",
                        weekday: 5,
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
      }),
    };
  };

  const fixedNow = new Date("2026-11-27T12:00:00Z");
  const first = await fetchGitHubContributions({
    yearParam: "recent",
    token: "test-token",
    fetchImpl: mockFetch,
    now: fixedNow,
  });
  assert.equal(first.status, 200);
  assert.equal(first.body.cacheStatus, "MISS");
  assert.equal(first.body.totalContributions, 50);
  assert.equal(first.body.totalCommitContributions, 42);
  assert.equal(first.body.restrictedContributionsCount, 5);
  assert.equal(first.body.streaks.current.days, 2);
  assert.deepEqual(first.body.availableYears, [2026, 2025]);

  const second = await fetchGitHubContributions({
    yearParam: "recent",
    token: "test-token",
    fetchImpl: mockFetch,
    now: fixedNow,
  });
  assert.equal(second.status, 200);
  assert.equal(second.body.cacheStatus, "HIT");
  assert.equal(callCount, 1);

  clearContributionCache();
});

test("API handler enforces GET and returns 503 no-store without GITHUB_TOKEN", async () => {
  const makeRes = () => {
    const headers = {};
    let statusCode = 200;
    let payload = null;
    return {
      headers,
      get statusCode() {
        return statusCode;
      },
      get payload() {
        return payload;
      },
      setHeader(k, v) {
        headers[k.toLowerCase()] = v;
      },
      status(code) {
        statusCode = code;
        return this;
      },
      json(body) {
        payload = body;
        return this;
      },
    };
  };

  const postRes = makeRes();
  await handler({ method: "POST", url: "/api/github-contributions" }, postRes);
  assert.equal(postRes.statusCode, 405);
  assert.equal(postRes.headers.allow, "GET");

  const prevToken = process.env.GITHUB_TOKEN;
  const prevGhToken = process.env.GH_TOKEN;
  delete process.env.GITHUB_TOKEN;
  delete process.env.GH_TOKEN;
  try {
    const getRes = makeRes();
    await handler(
      { method: "GET", url: "/api/github-contributions?year=recent", query: { year: "recent" } },
      getRes
    );
    assert.equal(getRes.statusCode, 503);
    assert.equal(getRes.headers["cache-control"], "no-store");
    assert.equal(getRes.payload.code, "GITHUB_TOKEN_MISSING");
  } finally {
    if (prevToken !== undefined) process.env.GITHUB_TOKEN = prevToken;
    if (prevGhToken !== undefined) process.env.GH_TOKEN = prevGhToken;
  }
});
