import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Read package.json version
const pkgPath = path.resolve(__dirname, 'package.json')
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'))
const appVersion = pkg.version || '1.2.0'

// Get Git commit & branch safely
function getGitCommit(): string {
  if (process.env.VERCEL_GIT_COMMIT_SHA) {
    return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)
  }
  try {
    return execSync('git rev-parse --short HEAD', { cwd: __dirname }).toString().trim()
  } catch {
    return 'local'
  }
}

function getGitBranch(): string {
  if (process.env.VERCEL_GIT_COMMIT_REF) {
    return process.env.VERCEL_GIT_COMMIT_REF
  }
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', { cwd: __dirname }).toString().trim()
  } catch {
    return 'main'
  }
}

const gitCommit = getGitCommit()
const gitBranch = getGitBranch()
const buildTime = new Date().toISOString()
const deployEnv = process.env.VERCEL_ENV || (process.env.NODE_ENV === 'production' ? 'production' : 'development')

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'html-version-inspector',
      transformIndexHtml(html) {
        const deployMeta = `
    <!-- Shusrusha Deployment Version: v${appVersion} | Commit: ${gitCommit} | Built: ${buildTime} -->
    <meta name="app-version" content="v${appVersion}" />
    <meta name="git-commit" content="${gitCommit}" />
    <meta name="git-branch" content="${gitBranch}" />
    <meta name="build-time" content="${buildTime}" />
    <meta name="deploy-env" content="${deployEnv}" />
        `.trim()

        return html
          .replace('</head>', `  ${deployMeta}\n  </head>`)
          .replace(
            '<div id="root"></div>',
            `<div id="root" data-app-version="v${appVersion}" data-git-commit="${gitCommit}" data-build-time="${buildTime}" data-deploy-env="${deployEnv}"></div>`
          )
      },
    },
  ],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __GIT_COMMIT__: JSON.stringify(gitCommit),
    __GIT_BRANCH__: JSON.stringify(gitBranch),
    __BUILD_TIME__: JSON.stringify(buildTime),
    __DEPLOY_ENV__: JSON.stringify(deployEnv),
  },
})
