import NProgress from 'nprogress'
import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '@/store'
import tool from '@/utils/tool'
import routes from './webRouter'
import 'nprogress/nprogress.css'

const title = import.meta.env.VITE_APP_TITLE
const defaultRoutePath = '/'
const whiteRoute = ['login', 'mineDoc']

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  NProgress.start()
  const userStore = useUserStore()
  const toTitle = to.meta.title ? to.meta.title : to.name
  document.title = `${String(toTitle)} - ${title}`
  const token = tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)

  // 登录状态下
  if (token) {
    if (to.name === 'login') {
      next({ path: defaultRoutePath })
      return
    }

    if (!userStore.user && userStore.user === undefined) {
      const data = await userStore.requestUserInfo()
      if (!data) {
        userStore.clearToken()
        next({ name: 'login', query: { redirect: to.fullPath } })
      }
      else {
        next({ path: to.path, query: to.query })
      }
    }
    else {
      next()
    }
  }
  else {
    // 未登录的情况下允许访问的路由
    if (!whiteRoute.includes(<string>to.name))
      next({ name: 'login', query: { redirect: to.fullPath } })
    else
      next()
  }
})

router.afterEach(() => {
  NProgress.done()
})

router.onError((error) => {
  NProgress.done()
  throw new Error(error)
})

export default router
