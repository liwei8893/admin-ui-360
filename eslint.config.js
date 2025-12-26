import antfu from '@antfu/eslint-config'
import eslintPluginBetterTailwindcss from 'eslint-plugin-better-tailwindcss'

/**
 * ESLint 配置文件
 *
 * 从 UnoCSS 迁移到 TailwindCSS 4
 *
 * 移除了 unocss: true 配置
 * 因为 @antfu/eslint-config 可能会根据 unocss 配置调整规则
 * 现在项目使用 TailwindCSS 4，不再需要这个配置
 */
export default antfu({
  ignores: ['public/', 'src/main.ts'],
  formatters: true,
  plugins: {
    'better-tailwindcss': eslintPluginBetterTailwindcss,
  },
  settings: {
    'better-tailwindcss': {
      entryPoint: 'src/style/tailwind.css',
    },
  },
})
