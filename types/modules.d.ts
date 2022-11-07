/// <reference types="vite/client" />

import {ComponentPublicInstance, FunctionalComponent} from "vue";

declare module '*.vue' {
    import type {DefineComponent} from 'vue'
    const component: DefineComponent<{}, {}, any>
    export default component
}

declare module 'vue' {
    export type JSXComponent<Props = any> = { new(): ComponentPublicInstance<Props> } | FunctionalComponent<Props>
}

declare module 'vue-router' {
    interface RouteMeta {
        title?: string
    }
}