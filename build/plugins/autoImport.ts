import AutoImport from 'unplugin-auto-import/vite'

export function createAutoImport() {
  return AutoImport({
    imports: ['vue', 'vue-router', 'pinia'],
    dts: true,
  })
}
