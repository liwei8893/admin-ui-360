import AutoImport from 'unplugin-auto-import/vite'

export function createAutoImport() {
  return AutoImport({
    imports: [
      'vue',
      'vue-router',
      'pinia',
      {
        'alova/client': ['useCaptcha', 'useWatcher', 'useRequest', 'usePagination', 'useForm'],
        '@arco-design/web-vue': ['Message'],
      },
    ],
    dirs: [
      'src/composables',
      'src/store',
    ],
    dts: true,
  })
}
