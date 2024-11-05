import antfu from '@antfu/eslint-config'

export default antfu({
  ignores: ['/public'],
  unocss: true,
  formatters: true,
})
