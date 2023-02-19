import { generate, getRgbStr } from '@arco-design/color'
import { defineStore } from 'pinia'

const storeSetup = () => {
  const mode = ref<'dark' | 'light'>('light')
  const tag = ref<boolean>(true)
  const menuCollapse = ref<boolean>(false)
  const menuWidth = ref<number>(230)
  const layout = ref<string>('classic')
  const skin = ref<string>('mine')
  const language = ref<string>('zh_CN')
  const animation = ref<string>('ma-slide-down')
  const color = ref<string>('#165dff')
  const fontSize = ref<number>(14)
  const setFontSize = (size: number) => {
    fontSize.value = size
    document.body.style.fontSize = `${size}px`
  }
  const toggleMode = (dark: 'dark' | 'light') => {
    mode.value = dark
    document.body.setAttribute('arco-theme', dark)
  }
  const toggleMenu = (status: boolean) => {
    menuCollapse.value = status
  }
  const toggleTag = (status: boolean) => {
    tag.value = status
  }
  const changeMenuWidth = (width: number) => {
    menuWidth.value = width
  }
  const changeLayout = (mode: string) => {
    layout.value = mode
  }
  const changeLanguage = (lang: string) => {
    language.value = lang
  }
  const changeColor = (colorValue: string) => {
    if (!/^#[0-9A-Za-z]{6}/.test(colorValue))
      return
    color.value = colorValue
    const list = generate(color.value, { list: true, dark: mode.value === 'dark' })
    list.forEach((color, index) => {
      const rgbStr = getRgbStr(color)
      document.body.style.setProperty(`--primary-${index + 1}`, rgbStr)
      document.body.style.setProperty(`--arcoblue-${index + 1}`, rgbStr)
    })
  }
  const changeAnimation = (name: string) => {
    animation.value = name
  }
  const useSkin = (name: string) => {
    skin.value = name
    document.body.setAttribute('mine-skin', name)
  }
  return { mode, tag, menuWidth, menuCollapse, layout, skin, language, animation, color, fontSize, toggleMode, setFontSize, toggleMenu, toggleTag, changeColor, useSkin, changeAnimation, changeLanguage, changeLayout, changeMenuWidth }
}
export const useAppStore = defineStore('app', storeSetup, { persist: true })
