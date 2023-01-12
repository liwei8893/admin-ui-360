<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <p v-html="content" />
  </BasicModal>
</template>

<script lang="tsx" setup>
import { BasicModal, useModalInner } from '@/components/modal'
import { isMobile } from '@/utils'
const emit = defineEmits(['success', 'register'])

const content = ref('')
const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  setModalProps({ width: isMobile ? '100%' : '600px', title: '查看' })
  content.value = data.html
})

const handleOk = async () => {
  console.log(content.value)
  closeModal()
  emit('success')
}
</script>

<style scoped>

</style>
