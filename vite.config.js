import { defineConfig } from 'vite'
import webExtension, { readJsonFile } from 'vite-plugin-web-extension'

export default defineConfig({
  root: 'src',
  build: { outDir: '../dist', emptyOutDir: true, cssMinify: false },
  plugins: [webExtension({
    browser: 'firefox',
    manifest: () => ({ ...readJsonFile('src/manifest.json'), version: readJsonFile('package.json').version })
  })]
})
