import type { PluginOption } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { createAutoImport } from './autoImport'
import { createComponents } from './components'
import { createCompression } from './compression'

export default function createVitePlugins() {
  const vitePlugins: (PluginOption | PluginOption[])[] = [
    vue(),
    // jsx支持
    vueJsx(),
    // 自动导入组件
    createComponents(),
    // 自动导入api
    createAutoImport(),
    // TailwindCSS 4 插件
    tailwindcss(),
    // gzip压缩插件
    createCompression(),
  ]
  return vitePlugins
}
