import type { App } from 'vue'
import auth from './auth'
import role from './role'
import copy from './copy'

export default {
  install(Vue: App) {
    Vue.directive('auth', auth)
    Vue.directive('role', role)
    Vue.directive('copy', copy)
  },
}
