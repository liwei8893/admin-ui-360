import { createI18n } from 'vue-i18n'
import { useAppStoreWithOut } from '@/store'

const setting = useAppStoreWithOut()

const getLanguage = () => {
  const loadFile = () => {
    if (setting.language === 'en')
      return import.meta.glob('./en/*.ts', { eager: true })

    return import.meta.glob('./zh_CN/*.ts', { eager: true })
  }

  const files = loadFile() as Record<string, any>
  const messages: Recordable = { [setting.language]: {} }

  Object.keys(files).forEach((key) => {
    const name = key?.match(/([A-Za-z0-9_]+)/g)?.[1]
    if (name && files[key].default)
      messages[setting.language][name] = files[key].default
  })

  return messages
}

const i18n = createI18n({
  locale: setting.language,
  legacy: false,
  globalInjection: true,
  fallbackLocale: 'zh_CN',
  messages: getLanguage(),
})

export default i18n
