<template>
  <a-modal v-bind="getBindValues" @ok="handleOk" @cancel="onClose">
    <template #title>
      <slot name="title"></slot>
    </template>
    <slot></slot>
    <template #footer>
      <slot name="footer"></slot>
    </template>
  </a-modal>
</template>

<script lang="ts">
export default {
  name: 'BasicModal',
}
</script>

<script lang="ts" setup>
import { computed, getCurrentInstance, nextTick, ref, toRaw, unref, watch } from 'vue'
import { basicProps } from '@cps/modal/src/props'
import type { ModalInstance, ModalProps } from '@cps/modal'
import { deepMerge, isFunction } from '@/utils'

const emit = defineEmits(['visible-change', 'ok', 'close', 'register'])
// 获取组件实例
const modalInstance: ModalInstance = {
  setModalProps: setModalProps,
  emitVisible: undefined,
}
const instance = getCurrentInstance()
instance && emit('register', modalInstance, instance.uid)

// 处理props
const visibleRef = ref(false)
const propsRef = ref(null)
const props = defineProps(basicProps)
const getMergeProps = computed((): ModalProps => {
  return deepMerge(toRaw(props), unref(propsRef))
})
const getProps = computed((): ModalProps => {
  const opt = {
    ...unref(getMergeProps),
    visible: unref(visibleRef),
  }
  return opt as ModalProps
})
const getBindValues = computed(() => {
  return {
    ...unref(getProps),
  }
})
watch(
  () => props.visible,
  (newVal, oldVal) => {
    if (newVal !== oldVal) visibleRef.value = newVal
  },
  { deep: true },
)

watch(
  () => visibleRef.value,
  visible => {
    nextTick(() => {
      emit('visible-change', visible)
      instance && modalInstance.emitVisible?.(visible, instance.uid)
    })
  },
  {
    immediate: false,
  },
)

function setModalProps(props: Partial<ModalProps>): void {
  propsRef.value = deepMerge(unref(propsRef) || ({} as any), props)

  if (Reflect.has(props, 'visible')) {
    visibleRef.value = !!props.visible
  }
}
// 处理关闭
const handleOk = () => {
  emit('ok')
}
const onClose = async e => {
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

<style scoped></style>
