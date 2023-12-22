import type { BuildOptions } from 'vite'

export default function createViteBuild(): BuildOptions {
  return {
    sourcemap: false,
    chunkSizeWarningLimit: 3072,
    minify: 'esbuild',
    target: 'esnext',
    cssCodeSplit: false, // 如果设置为false，整个项目中的所有 CSS 将被提取到一个 CSS 文件中
    reportCompressedSize: false, // 启用/禁用 gzip 压缩大小报告。压缩大型输出文件可能会很慢，因此禁用该功能可能会提高大型项目的构建性能。
    rollupOptions: {
      output: {
        // 手动分包,第三方包会被打包到一个单独的包中
        manualChunks(id) {
          if (id.includes('node_modules'))
            return 'vendor'
        },
      },
    },
  }
}
