<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-table :columns="columns" :data="tableData" />
  </BasicModal>
</template>

<script lang="ts">
export default {
  name: 'BatchResult',
}
</script>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@/components/modal'
import { isMobile } from '@/utils'
import { ref } from 'vue'

const columns = ref()
const tableData = ref()

const emit = defineEmits(['success', 'register'])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async data => {
  setModalProps({
    title: '结果页',
    width: isMobile ? '100%' : '80%',
    ...(data.props && data.props),
  })
  columns.value = data.columns
  tableData.value = data.data
})

const handleOk = () => {
  closeModal()
}
</script>

<style scoped></style>
