/// <reference types="vite/client" />

import type { ComponentPublicInstance, DefineComponent, FunctionalComponent } from "vue";

declare global{
    declare module '*.vue' {
        const component: DefineComponent<{}, {}, any>
        export default component
    }

    declare module 'vue' {
        export type JSXComponent<Props = any> = { new(): ComponentPublicInstance<Props> } | FunctionalComponent<Props>
    }
}
