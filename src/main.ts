import * as maIcons from '@/assets/ma-icons'
import globalComponents from '@/components'
import i18n from '@/i18n'

import { initPackages } from '@/libs/init'
import * as common from '@/utils/common'
import tool from '@/utils/tool'
import ArcoVue from '@arco-design/web-vue'
import ArcoVueIcon from '@arco-design/web-vue/es/icon'
import { createApp } from 'vue'
import packageJson from '../package.json'
import App from './App.vue'

import directives from './directives'

import router from './router'

import pinia from './store'

// 官方样式
import '@arco-design/web-vue/dist/arco.css'
// MineAdmin样式
// import '@arco-themes/vue-mine-admin/index.less'
import './style/skin.less'

// import './style/index.css'
import './style/global.less'
import '@unocss/reset/tailwind-compat.css'
import 'virtual:uno.css'

async function bootstrap() {
  const app = createApp(App)

  app.use(pinia)

  // ! 需要注意调用时机
  await initPackages()

  app.use(ArcoVue, {})
  app.use(ArcoVueIcon)
  app.use(globalComponents)
  app.use(router)
  app.use(i18n)
  app.use(directives)

  // 注册ma-icon图标
  for (const icon in maIcons)
    app.component(`MaIcon${icon}`, maIcons[icon])

  app.config.globalProperties.$tool = tool
  app.config.globalProperties.$common = common

  await router.isReady()

  app.mount('#app')

  tool.capsule('MineAdmin', `v${packageJson.version} Release`)
  tool.capsule('MineAdmin官网', 'https://www.mineadmin.com')
  tool.capsule('MineAdmin文档', 'https://doc.mineadmin.com')
  tool.capsule('MineAdminGitee', 'https://gitee.com/xmo/MineAdmin')
  tool.capsule('MineAdmin-Vue-Gitee', 'https://gitee.com/xmo/MineAdmin-Vue')
}

bootstrap().then()
