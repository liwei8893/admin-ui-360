import type { PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import VitePluginCertificate from 'vite-plugin-mkcert'
import createCompression from './compression'

export default function createVitePlugins(viteEnv, isBuild = false) {
  const vitePlugins: (PluginOption | PluginOption[])[] = [vue(), vueJsx(), VitePluginCertificate() as PluginOption]
  isBuild && vitePlugins.push(...createCompression(viteEnv))
  return vitePlugins
}
