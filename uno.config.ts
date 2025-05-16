import presetRemToPx from '@unocss/preset-rem-to-px'
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetWind3,
  transformerAttributifyJsx,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetWind3({ dark: 'media' }),
    presetAttributify(),
    presetIcons(),
    presetRemToPx({ baseFontSize: 16 }),
  ],
  shortcuts: {
    'flex-center': 'flex justify-center items-center',
  },
  theme: {
    fontFamily: {
      sans: ['Graphik', 'sans-serif'],
      serif: ['Merriweather', 'serif'],
    },
  },
  transformers: [
    transformerVariantGroup(),
    transformerDirectives(),
    transformerAttributifyJsx(),
  ],
})
