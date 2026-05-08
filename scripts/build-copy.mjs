/**
 * Cross-platform build helper to copy files after Next.js build
 * Works on Windows, macOS, and Linux without shell dependencies
 */

import { cpSync } from 'fs'
import { existsSync } from 'fs'
import { join } from 'path'

const cwd = process.cwd()
const isNetlifyBuild =
  process.env.NETLIFY === 'true' || process.env.BUILD_TARGET === 'netlify'

console.log('Copying static files...')

const standaloneDir = join(cwd, '.next', 'standalone')

if (isNetlifyBuild || !existsSync(standaloneDir)) {
  console.log('Standalone build output not found, skipping copy step.')
  process.exit(0)
}

// Copy .next/static to .next/standalone/.next/
cpSync(
  join(cwd, '.next', 'static'),
  join(standaloneDir, '.next', 'static'),
  {
    recursive: true,
    force: true,
  }
)

console.log('Copied .next/static')

// Copy public to .next/standalone/
cpSync(
  join(cwd, 'public'),
  join(standaloneDir, 'public'),
  {
    recursive: true,
    force: true,
  }
)

console.log('Copied public directory')
console.log('Build preparation complete!')
