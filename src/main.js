import { createApp } from 'vue'
import ArcoVue from '@arco-design/web-vue'
import ArcoVueIcon from '@arco-design/web-vue/es/icon'

// import globalComponents from '@/components'
import App from './App.vue'
import router from './router'
import store from './store'
import i18n from '@/i18n'
import directives from './directives'

// 官方样式
import '@arco-design/web-vue/dist/arco.css'
// MineAdmin样式
// import '@arco-themes/vue-mine-admin/index.less'
import './style/skin.less'
import './style/index.css'
import './style/global.less'

import * as maIcons from '@/assets/ma-icons'
import tool from '@/utils/tool'
import * as common from '@/utils/common'
import packageJson from '../package.json'

const app = createApp(App)

app.use(ArcoVue, {})
app.use(ArcoVueIcon)
app.use(router)
app.use(store)
app.use(i18n)
app.use(directives)

// 注册ma-icon图标
for (let icon in maIcons) {
  app.component(`MaIcon${icon}`, maIcons[icon])
}

app.config.globalProperties.$tool = tool
app.config.globalProperties.$common = common

app.mount('#app')

tool.capsule('MineAdmin', `v${packageJson.version} Release`)
console.log('MineAdmin 官网  https://www.mineadmin.com')
console.log('MineAdmin 文档  https://doc.mineadmin.com')
console.log('MineAdmin Gitee https://gitee.com/xmo/MineAdmin')
console.log('MineAdmin-Vue Gitee https://gitee.com/xmo/MineAdmin-Vue')
console.log('请不要吝啬您的 star，谢谢 ~ 🤩🤩🤩')
