import type { BuildOptions } from 'vite'

export default function createViteBuild(): BuildOptions {
  return {
    sourcemap: false,
    chunkSizeWarningLimit: 1500,
    minify: 'esbuild',
  }
}
