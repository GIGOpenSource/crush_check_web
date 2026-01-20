// i18n 配置文件
import { createI18n } from 'vue-i18n'
import zh from './locales/zh'
import en from './locales/en'
import es from './locales/es'
import pt from './locales/pt'
import ja from './locales/ja'
import ko from './locales/ko'

// 获取本地存储的语言设置，默认为中文
const getDefaultLocale = () => {
  if (typeof uni !== 'undefined') {
    const savedLocale = uni.getStorageSync('locale')
    if (savedLocale) {
      return savedLocale
    }
  }
  return 'zh'
}

const messages = {
  zh,
  en,
  es,
  pt,
  ja,
  ko
}

const i18n = createI18n({
  legacy: false,
  locale: getDefaultLocale(),
  fallbackLocale: 'zh',
  messages,
  globalInjection: true
})

// 设置语言的方法
export const setLocale = (locale) => {
  i18n.global.locale.value = locale
  if (typeof uni !== 'undefined') {
    uni.setStorageSync('locale', locale)
  }
}

// 获取当前语言
export const getLocale = () => {
  return i18n.global.locale.value
}

// 获取翻译函数
export const t = (key, params) => {
  return i18n.global.t(key, params)
}

export default i18n

