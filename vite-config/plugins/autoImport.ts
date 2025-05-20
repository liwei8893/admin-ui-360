import AutoImport from 'unplugin-auto-import/vite'

export function createAutoImport() {
  return AutoImport({
    imports: [
      'vue',
      'vue-router',
      'pinia',
      '@vueuse/core',
      {
        'alova/client': ['useCaptcha', 'useWatcher', 'useRequest', 'usePagination', 'useForm'],
        '@arco-design/web-vue': ['Message'],
        '@vueuse/router': ['useRouteParams', 'useRouteQuery', 'useRouteHash'],
      },
    ],
    dirs: [
      'src/composables',
      'src/store',
    ],
    dts: true,
  })
}
