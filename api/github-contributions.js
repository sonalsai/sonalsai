import { fetchGitHubContributions } from "../server/githubContributions.js";

/** Vercel function. It keeps the GitHub token on the server; vite.config.js serves it locally. */
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, code: "METHOD_NOT_ALLOWED" });
  }

  const { status, body } = await fetchGitHubContributions({
    year: new URL(req.url, "http://localhost").searchParams.get("year") || undefined,
    token: process.env.GITHUB_TOKEN || process.env.GH_TOKEN,
  });
  res.setHeader(
    "Cache-Control",
    status === 200 ? "public, s-maxage=900, stale-while-revalidate=3600" : "no-store"
  );
  return res.status(status).json(body);
}
