import { URL, fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import createVitePlugins from './vite/plugins/index'
import createViteBuild from './vite/build/index'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    plugins: createVitePlugins(env, command === 'build'),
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
      port: env.VITE_APP_PORT || process.env.port,
      https: false,
    },
  }
})
