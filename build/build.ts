import type { BuildOptions } from 'vite'

export default function createViteBuild(): BuildOptions {
  return {
    sourcemap: false,
    chunkSizeWarningLimit: 2048,
    minify: 'esbuild',
    target: 'esnext',
    cssCodeSplit: false, // 如果设置为false，整个项目中的所有 CSS 将被提取到一个 CSS 文件中
  }
}
