import type { PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { createCompression } from './compression'
import { createComponents } from './components'
import { createAutoImport } from './autoImport'
import { createDefineOptions } from './defineOptions'

export default function createVitePlugins(viteEnv: ViteEnv, isBuild = false) {
  const vitePlugins: (PluginOption | PluginOption[])[] = [
    vue({
      reactivityTransform: true,
    }),
    // jsx支持
    vueJsx(),
    // 自动导入组件
    createComponents(),
    // 自动导入api
    createAutoImport(),
    // setup 使用option Api
    createDefineOptions(),
  ]
  // gzip压缩插件
  isBuild && vitePlugins.push(...createCompression(viteEnv))
  return vitePlugins
}
