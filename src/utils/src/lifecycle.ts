import { nextTick, onActivated, onMounted } from 'vue'

export function onMountedOrActivated(hook: AnyFunction<any>) {
  let mounted: boolean

  onMounted(() => {
    hook()
    nextTick(() => {
      mounted = true
    })
  })

  onActivated(() => {
    if (mounted) {
      hook()
    }
  })
}

export { tryOnMounted, tryOnUnmounted } from '@vueuse/core'
