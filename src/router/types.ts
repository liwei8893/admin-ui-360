import type { defineComponent } from 'vue'
import type { RouteMeta, RouteRecordRaw } from 'vue-router'

import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    type?: string
    icon?: string
    title?: string
    hidden?: boolean
    hiddenBreadcrumb?: boolean
  }
}

export type Component<T = any> =
  | ReturnType<typeof defineComponent>
  | (() => Promise<typeof import('*.vue')>)
  | (() => Promise<T>)

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
export interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'meta'> {
  children?: AppRouteRecordRaw[]
  component?: Component | string
  components?: Component
  parent_id?: number
  hidden?: boolean
  redirect?: any
  meta: RouteMeta
  name: string
  path?: string
  props?: Recordable
}
