<template>
  <a-drawer v-bind="getBindValues" @ok="handleOk" @cancel="onClose">
    <template #header>
      <slot name="header" />
    </template>
    <template #title>
      <slot name="title" />
    </template>
    <slot />
    <template #footer>
      <slot name="footer" />
    </template>
  </a-drawer>
</template>

<script lang="ts" setup>
import type { DrawerInstance, DrawerProps } from './typing'
import { basicProps } from './props'
import { deepMerge, isFunction } from '@/utils'

const props = defineProps(basicProps)

const emit = defineEmits(['visibleChange', 'ok', 'close', 'register'])

const drawerInstance: DrawerInstance = {
  setDrawerProps,
  emitVisible: undefined,
}
const instance = getCurrentInstance()
instance && emit('register', drawerInstance, instance.uid)

const visibleRef = ref(false)
const propsRef = ref(null)
const getMergeProps = computed((): DrawerProps => {
  return deepMerge(toRaw(props), unref(propsRef))
})
const getProps = computed((): DrawerProps => {
  const opt = {
    placement: 'right',
    ...unref(getMergeProps),
    visible: unref(visibleRef),
  }
  const { isDetail, width } = opt
  if (isDetail) {
    if (!width)
      opt.width = '100%'
  }
  return opt as DrawerProps
})
const getBindValues = computed((): DrawerProps => {
  return {
    ...unref(getProps),
  }
})

watch(
  () => props.visible,
  (newVal, oldVal) => {
    if (newVal !== oldVal)
      visibleRef.value = newVal
  },
  { deep: true },
)

watch(
  () => visibleRef.value,
  (visible) => {
    nextTick(() => {
      emit('visibleChange', visible)
      instance && drawerInstance.emitVisible?.(visible, instance.uid)
    })
  },
)

function setDrawerProps(props: Partial<DrawerProps>): void {
  // 保留最后的 setDrawerProps
  propsRef.value = deepMerge(unref(propsRef) || ({} as any), props)

  if (Reflect.has(props, 'visible'))
    visibleRef.value = !!props.visible
}
// 关闭
async function onClose(e) {
  const { closeFunc } = unref(getProps)
  emit('close', e)
  if (closeFunc && isFunction(closeFunc)) {
    const res = await closeFunc()
    visibleRef.value = !res
    return
  }
  visibleRef.value = false
}
function handleOk() {
  emit('ok')
}
</script>

<style lang="less"></style>
