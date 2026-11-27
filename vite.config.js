import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { fetchGitHubContributions } from './server/githubContributions.js'

// Local Vite dev middleware mirroring Vercel's /api/github-contributions serverless function
const githubTelemetryDevPlugin = (mode) => ({
  name: 'github-telemetry-dev-api',
  configureServer(server) {
    const env = loadEnv(mode, process.cwd(), '')
    server.middlewares.use('/api/github-contributions', async (req, res, next) => {
      if (req.method !== 'GET') {
        if (req.method === 'HEAD' || req.method === 'OPTIONS') return next()
        res.statusCode = 405
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(JSON.stringify({ ok: false, code: 'METHOD_NOT_ALLOWED' }))
        return
      }

      const url = new URL(req.url || '/', 'http://localhost')
      const yearParam = url.searchParams.get('year') ?? undefined
      const forceRefresh = url.searchParams.get('refresh') === '1'
      const token = env.GITHUB_TOKEN || process.env.GITHUB_TOKEN || env.GH_TOKEN || process.env.GH_TOKEN || ''

      const result = await fetchGitHubContributions({
        yearParam,
        token,
        forceRefresh,
      })

      res.statusCode = result.status
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')
      res.end(JSON.stringify(result.body))
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), githubTelemetryDevPlugin(mode)],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
}))
