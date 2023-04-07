import type {
  VNode,
  VNodeChild,
  ComponentPublicInstance,
  FunctionalComponent,
  PropType as VuePropType,
  Plugin,
} from 'vue'

declare global {
  interface ViteEnv {
    VITE_APP_PORT: number;
    VITE_APP_ENV: string
    VITE_APP_BASE_URL: string
    VITE_APP_WS_URL: string
    VITE_BUILD_COMPRESS: 'gzip' | 'brotli'
  }
  type AnyFunction<T> = (...args: any[]) => T
  type EmitType = (event: string, ...args: any[]) => void
  type LabelValueOptions = {
    label: string
    value: any
    [key: string]: string | number | boolean
  }[]
  type ComponentRef<T extends HTMLElement = HTMLDivElement> = ComponentElRef<T> | null
  type ElRef<T extends HTMLElement = HTMLDivElement> = Nullable<T>
  interface ComponentElRef<T extends HTMLElement = HTMLDivElement> {
    $el: T
  }
  type CustomizedHTMLElement<T> = HTMLElement & T

  type SFCWithInstall<T> = T & Plugin
  // vue
  type PropType<T> = VuePropType<T>
  type VueNode = VNodeChild | JSX.Element

  export type Writable<T> = {
    -readonly [P in keyof T]: T[P]
  }

  type Nullable<T> = T | null
  type Recordable<T = any> = Record<string, T>
  type ReadonlyRecordable<T = any> = {
    readonly [key: string]: T
  }
  type Indexable<T = any> = {
    [key: string]: T
  }
  type DeepPartial<T> = {
    [P in keyof T]?: DeepPartial<T[P]>
  }
  type TimeoutHandle = ReturnType<typeof setTimeout>
  type IntervalHandle = ReturnType<typeof setInterval>

  interface ChangeEvent extends Event {
    target: HTMLInputElement
  }

  interface WheelEvent {
    path?: EventTarget[]
  }
  interface ImportMetaEnv extends ViteEnv {
    __: unknown
  }

  function parseInt(s: string | number, radix?: number): number

  function parseFloat(string: string | number): number
}
