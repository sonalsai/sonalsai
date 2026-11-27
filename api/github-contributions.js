import { fetchGitHubContributions } from "../server/githubContributions.js";

/**
 * Vercel Serverless endpoint proxying live GitHub GraphQL contribution data
 * while keeping the API token strictly server-side.
 */
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({
      ok: false,
      code: "METHOD_NOT_ALLOWED",
      message: "Only GET requests are supported.",
    });
  }

  const url = new URL(req.url || "/", "http://localhost");
  const yearParam = req.query?.year ?? url.searchParams.get("year") ?? undefined;
  const forceRefresh =
    (req.query?.refresh ?? url.searchParams.get("refresh")) === "1";

  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
  const result = await fetchGitHubContributions({
    yearParam,
    token,
    forceRefresh,
  });

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (result.status === 200) {
    res.setHeader(
      "Cache-Control",
      forceRefresh
        ? "no-store"
        : "public, s-maxage=900, stale-while-revalidate=3600"
    );
  } else {
    res.setHeader("Cache-Control", "no-store");
  }

  return res.status(result.status).json(result.body);
}
