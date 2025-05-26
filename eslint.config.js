import antfu from '@antfu/eslint-config'

export default antfu({
  ignores: ['public/', 'src/main.ts'],
  unocss: true,
  formatters: true,
})
