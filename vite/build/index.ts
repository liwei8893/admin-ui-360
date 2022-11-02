import type { BuildOptions } from 'vite'

export default function createViteBuild(): BuildOptions {
  return {
    sourcemap: false,
    chunkSizeWarningLimit: 2048,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, //打包时删除console
        drop_debugger: true, //打包时删除 debugger
      },
      output: {
        // 去掉注释内容
        comments: true,
      },
    },
    cssCodeSplit: false, // 如果设置为false，整个项目中的所有 CSS 将被提取到一个 CSS 文件中
  }
}
