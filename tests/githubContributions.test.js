import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/github-contributions.js";
import {
  clearContributionCache,
  computeContributionMetrics,
  fetchGitHubContributions,
  resolveDateRange,
} from "../server/githubContributions.js";

const now = new Date("2026-11-27T12:00:00Z");
const day = (date, contributionCount) => ({ date, contributionCount });

/** Stands in for GitHub, counts the calls and keeps the last request. */
const fakeGitHub = (weeks) => {
  const github = async (url, options) => {
    github.calls += 1;
    github.variables = JSON.parse(options.body).variables;
    if (github.down) throw new Error("secret detail from GitHub");
    const contributionCalendar = { totalContributions: 6, weeks };
    const contributionsCollection = { contributionYears: [2026, 2025], contributionCalendar };
    return { ok: true, json: async () => ({ data: { user: { contributionsCollection } } }) };
  };
  github.calls = 0;
  return github;
};

test("date ranges cover the last 365 days or one calendar year", () => {
  const dates = (year) => {
    const range = resolveDateRange(year, now);
    return range && [range.from.toISOString(), range.to.toISOString()];
  };
  assert.deepEqual(dates("recent"), ["2025-11-28T00:00:00.000Z", "2026-11-27T23:59:59.999Z"]);
  assert.deepEqual(dates("2024"), ["2024-01-01T00:00:00.000Z", "2024-12-31T23:59:59.999Z"]);
  assert.deepEqual(dates("2026"), ["2026-01-01T00:00:00.000Z", "2026-11-27T23:59:59.999Z"]);
  for (const wrong of ["9999", "1999", "20x4", "2024; drop"]) assert.equal(dates(wrong), null);
});

test("active days and the longest streak are counted across weeks", () => {
  const weeks = [
    { contributionDays: [day("2026-11-20", 0), day("2026-11-21", 2)] },
    { contributionDays: [day("2026-11-22", 4), day("2026-11-23", 1), day("2026-11-24", 0)] },
    { contributionDays: [day("2026-11-25", 3), day("2026-11-26", 5), day("2026-11-27", 0)] },
  ];
  assert.deepEqual(computeContributionMetrics(weeks), { activeDays: 5, longestStreak: 3 });
  assert.deepEqual(computeContributionMetrics([]), { activeDays: 0, longestStreak: 0 });
});

test("answers are kept for 15 minutes, and used for a day if GitHub fails", async () => {
  clearContributionCache();
  const github = fakeGitHub([{ contributionDays: [day("2026-11-26", 4), day("2026-11-27", 2)] }]);
  const ask = (minutesLater, year) =>
    fetchGitHubContributions({
      year,
      token: "test-token",
      fetchImpl: github,
      now: new Date(now.getTime() + minutesLater * 60 * 1000),
    });

  const first = await ask(0);
  assert.equal(first.status, 200);
  assert.equal(first.body.totalContributions, 6);
  assert.equal(first.body.longestStreak, 2);
  assert.deepEqual(first.body.availableYears, [2026, 2025]);
  assert.deepEqual(github.variables, {
    login: "sonalsai",
    from: "2025-11-28T00:00:00.000Z",
    to: "2026-11-27T23:59:59.999Z",
  });

  assert.deepEqual(await ask(14), first);
  assert.equal(github.calls, 1);
  await ask(16);
  assert.equal(github.calls, 2);
  await ask(16, "2025");
  assert.equal(github.calls, 3);

  github.down = true;
  assert.deepEqual(await ask(60), first);
  const tooOld = await ask(60 * 30);
  assert.equal(tooOld.status, 502);
  assert.doesNotMatch(JSON.stringify(tooOld.body), /secret|test-token/);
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
