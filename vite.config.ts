import type { ConfigEnv, UserConfig } from 'vite'
import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'
import { loadEnv } from 'vite'
import { createViteBuild, createVitePlugins, wrapperEnv } from './vite-config'

export default ({ command, mode }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, process.cwd())
  const viteEnv = wrapperEnv(env)
  const { VITE_APP_PORT } = viteEnv
  return {
    plugins: createVitePlugins(viteEnv, command === 'build'),
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@cps': fileURLToPath(new URL('./src/components', import.meta.url)),
        'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
        '#': fileURLToPath(new URL('./types', import.meta.url)),
      },
    },
    build: createViteBuild(),
    server: {
      host: '0.0.0.0',
      port: VITE_APP_PORT,
    },
  }
}
