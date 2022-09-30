import type { PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import VitePluginCertificate from 'vite-plugin-mkcert'
import { createCompression } from './compression'
import { createComponents } from './components'
import { createAutoImport } from './autoImport'

export default function createVitePlugins(viteEnv, isBuild = false) {
  const vitePlugins: (PluginOption | PluginOption[])[] = [
    vue(),
    // jsx支持
    vueJsx(),
    // https 证书插件
    VitePluginCertificate({source:'coding'}) as PluginOption,
    // 自动导入组件
    createComponents(),
    // 自动导入api
    createAutoImport(),
  ]
  // gzip压缩插件
  isBuild && vitePlugins.push(...createCompression(viteEnv))
  return vitePlugins
}
