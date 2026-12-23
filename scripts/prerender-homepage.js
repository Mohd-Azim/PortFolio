import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Toaster } from 'sonner'
import { createServer } from 'vite'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const projectDir = path.resolve(scriptDir, '..')
const outputPath = path.join(projectDir, 'dist', 'index.html')
const vite = await createServer({
  configFile: path.join(projectDir, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(createElement(
    StrictMode,
    null,
    createElement(App),
    createElement(Toaster, { position: 'bottom-right', theme: 'dark', richColors: true }),
  ))
  const html = await fs.readFile(outputPath, 'utf8')
  const prerenderedHtml = html.replace(
    /<div id="root"[^>]*>[\s\S]*?<\/div>(?=\s*<\/body>)/,
    `<div id="root" data-ssr="true">${markup}</div>`,
  )

  if (prerenderedHtml === html) {
    throw new Error('Could not find the homepage root container in dist/index.html')
  }

  await fs.writeFile(outputPath, prerenderedHtml, 'utf8')
  console.log('Prerendered homepage content into dist/index.html')
} finally {
  await vite.close()
}
