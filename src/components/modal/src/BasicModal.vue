<script lang="ts" setup>
import type { ModalInstance, ModalProps } from '@cps/modal'
import { basicProps } from '@cps/modal/src/props'
import { cloneDeep } from 'lodash-es'
import { deepMerge, isFunction } from '@/utils'

const props = defineProps(basicProps)

const emit = defineEmits(['visibleChange', 'ok', 'close', 'register'])

// 获取组件实例
const modalInstance: ModalInstance = {
  setModalProps,
  emitVisible: undefined,
}
const instance = getCurrentInstance()
instance && emit('register', modalInstance, instance.uid)

// 处理props
const visibleRef = ref(false)
const propsRef = ref(null)

const getProps = computed<ModalProps>((): ModalProps => {
  return { ...deepMerge(toRaw(props), unref(propsRef)), visible: visibleRef.value }
})
const getBindValues = computed<ModalProps>(() => {
  return cloneDeep(getProps.value)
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
      instance && modalInstance.emitVisible?.(visible, instance.uid)
    })
  },
  {
    immediate: false,
  },
)

function setModalProps(props: Partial<ModalProps>): void {
  propsRef.value = deepMerge(unref(propsRef) || ({} as any), props)
  if (Reflect.has(props, 'visible'))
    visibleRef.value = !!props.visible
}
// 处理关闭
function handleOk() {
  emit('ok')
}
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
</script>

<script lang="ts">
export default {
  name: 'BasicModal',
}
</script>

<template>
  <a-modal v-bind="getBindValues" @ok="handleOk" @cancel="onClose">
    <template #title>
      <slot name="title" />
    </template>
    <slot />
    <template #footer>
      <slot name="footer" />
    </template>
  </a-modal>
</template>

<style scoped></style>
