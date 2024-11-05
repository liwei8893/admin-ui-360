import type { App } from 'vue'
import auth from './auth'
import copy from './copy'
import role from './role'

export default {
  install(Vue: App) {
    Vue.directive('auth', auth)
    Vue.directive('role', role)
    Vue.directive('copy', copy)
  },
}
