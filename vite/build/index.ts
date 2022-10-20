import type { BuildOptions } from 'vite'

export default function createViteBuild(): BuildOptions {
  return {
    sourcemap: false,
    chunkSizeWarningLimit: 1500,
    minify: 'esbuild',
    // rollupOptions: {
    //   output: {
    //     manualChunks(id) {
    //       if (id.includes('node_modules')) {
    //         return id.toString().split('node_modules/')[1].split('/')[0].toString()
    //       }
    //     },
    //     chunkFileNames: chunkInfo => {
    //       const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split('/') : []
    //       const fileName = facadeModuleId[facadeModuleId.length - 2] || '[name]'
    //       return `js/${fileName}/[name].[hash].js`
    //     },
    //   },
    // },
  }
}
