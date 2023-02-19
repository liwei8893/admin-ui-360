import { defineStore } from 'pinia'
import type { RouteRecordRaw } from 'vue-router'
import { isObject } from '@/utils'
import type { AppRouteRecordRaw } from '@/router/types'
import type { LoginParams } from '@/api/login'
import loginApi from '@/api/login'
import router from '@/router'
import { homePage } from '@/router/homePageRoutes'
import webRouter from '@/router/webRouter'
import { useAppStore, useDictStore } from '@/store'
import tool from '@/utils/tool'
import type { AdminLoginInfoResult } from '@/types/users'

// 路由扁平化
const flatAsyncRoutes = (routes: AppRouteRecordRaw[], breadcrumb: AppRouteRecordRaw[] = []) => {
  const res: AppRouteRecordRaw[] = []
  routes.forEach((route) => {
    const tmp = { ...route }
    if (tmp.children) {
      const childrenBreadcrumb = [...breadcrumb]
      childrenBreadcrumb.push(route)
      const tmpRoute: AppRouteRecordRaw = { ...route }
      tmpRoute.meta.breadcrumb = childrenBreadcrumb
      delete tmpRoute.children
      res.push(tmpRoute)
      const childrenRoutes = flatAsyncRoutes(tmp.children, childrenBreadcrumb)
      childrenRoutes.forEach((item) => {
        res.push(item)
      })
    }
    else {
      const tmpBreadcrumb = [...breadcrumb]
      tmpBreadcrumb.push(tmp)
      tmp.meta.breadcrumb = tmpBreadcrumb
      res.push(tmp)
    }
  })
  return res
}

const views = import.meta.glob('../../views/**/**.vue')
// const empty = import.meta.glob('../../layout/empty.vue')

// 菜单转换路由
const filterAsyncRouter = (routerMap): AppRouteRecordRaw[] => {
  const accessedRouters: AppRouteRecordRaw[] = []
  routerMap.forEach((item) => {
    if (item.meta.type !== 'B') {
      if (item.meta.type === 'I') {
        item.meta.url = item.path
        item.path = `/maIframe/${item.name}`
      }

      const route: AppRouteRecordRaw = {
        path: item.path,
        name: item.name,
        hidden: +item.hidden === 1,
        meta: item.meta,
        children: item.children ? filterAsyncRouter(item.children) : [],
        component: views[`../../views/${item.component}.vue`],
      }
      accessedRouters.push(route)
    }
  })
  return accessedRouters
}

// 去除按钮菜单
const removeButtonMenu = (routers?: AppRouteRecordRaw[]) => {
  const handlerAfterRouters: AppRouteRecordRaw[] = []
  routers?.forEach((item) => {
    if (item.meta.type !== 'B' && !item.meta.hidden) {
      const route = item
      if (item.children && item.children.length > 0)
        route.children = removeButtonMenu(item.children)

      handlerAfterRouters.push(route)
    }
  })
  return handlerAfterRouters
}

type UserStoreType = Partial<AdminLoginInfoResult>

const useUserStore = defineStore('user', {
  state: (): UserStoreType => ({
    codes: undefined,
    roles: undefined,
    routers: undefined,
    user: undefined,
    menus: undefined,
  }),

  getters: {
    getUserInfo: state => state.user,
  },

  actions: {
    setToken(token) {
      tool.local.set(import.meta.env.VITE_APP_TOKEN_PREFIX, token)
    },

    getToken() {
      return tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)
    },

    clearToken() {
      tool.local.remove(import.meta.env.VITE_APP_TOKEN_PREFIX)
    },

    setInfo(data) {
      this.$patch(data)
    },

    resetUserInfo() {
      this.$reset()
    },

    setMenu(data) {
      const routers = flatAsyncRoutes(filterAsyncRouter(data))
      routers.map(item => router.addRoute('layout', item as unknown as RouteRecordRaw))
    },

    async requestUserInfo() {
      try {
        const response = await loginApi.getInfo()
        if (!response || !response.data) {
          await router.push({ name: 'login' })
          return
        }
        this.setInfo(response.data)
        homePage.children = webRouter[0].children
        this.setMenu(this.routers)
        this.routers = removeButtonMenu(this.routers)
        this.routers.unshift(homePage)
        this.setApp()
        this.setDict()
        return response
      }
      catch (e) {
        this.clearToken()
        await router.push({ name: 'login' })
      }
    },

    async login(form: LoginParams) {
      try {
        const { data } = await loginApi.login(form)
        this.setToken(data.token)
        await this.requestUserInfo()
        return true
      }
      catch (e) {
        return false
      }
    },

    async logout() {
      await loginApi.logout()
      tool.local.remove('tags')
      this.clearToken()
      this.resetUserInfo()
    },

    setApp() {
      const appStore = useAppStore()
      const setting = this.user?.backend_setting
      if (isObject(setting)) {
        appStore.setFontSize(setting.fontSize ?? appStore.fontSize)
        appStore.toggleMode(setting.mode ?? appStore.mode)
        appStore.toggleMenu(setting.menuCollapse ?? appStore.menuCollapse)
        appStore.toggleTag(setting.tag ?? appStore.tag)
        appStore.changeMenuWidth(setting.menuWidth ?? appStore.menuWidth)
        appStore.changeLayout(setting.layout ?? appStore.layout)
        appStore.useSkin(setting.skin ?? appStore.skin)
        appStore.changeColor(setting.color ?? appStore.color)
      }
    },
    setDict() {
      // 设置数据字典信息
      const dictStore = useDictStore()
      dictStore.setAllDict()
    },
  },
})

export default useUserStore
