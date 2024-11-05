import presetRemToPx from '@unocss/preset-rem-to-px'
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetUno({ dark: 'media' }),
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
    extend: {
      spacing: {
        128: '32rem',
        144: '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
    colors: {
      primary: 'var(--color-primary)',
      primary1: 'var(--color-primary1)',
      primary2: 'var(--color-primary2)',
      primary3: 'var(--color-primary3)',
    },
  },
  transformers: [
    transformerVariantGroup(),
    transformerDirectives(),
  ],
})
