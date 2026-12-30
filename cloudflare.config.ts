import { defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'todo-app',
    compatibilityDate: '2026-12-29',
    entrypoint,
    workersDev: true,
    previewUrls: false,
    env: {}
  }
})
