import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import githubContributions from './api/github-contributions.js'

/** Runs the Vercel function in api/ on the local dev server, with the token from .env.local. */
const localApi = (mode) => ({
  name: 'local-api',
  configureServer(server) {
    Object.assign(process.env, loadEnv(mode, process.cwd(), ['GITHUB_TOKEN', 'GH_TOKEN']))
    server.middlewares.use('/api/github-contributions', (req, res) => {
      res.status = (code) => Object.assign(res, { statusCode: code })
      res.json = (body) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(JSON.stringify(body))
      }
      return githubContributions(req, res)
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), localApi(mode)],
  build: { copyPublicDir: !isSsrBuild }, // the second build only makes scripts/prerender.jsx runnable
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
}))
