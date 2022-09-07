import AutoImport from 'unplugin-auto-import/vite'

export const createAutoImport = () => {
  return AutoImport({
    imports: ['vue', 'vue-router', 'pinia'],
    dts: true,
  })
}
