<script lang="ts" setup>
import { BasicModal, useModalInner } from '@/components/modal'
import { isMobile } from '@/utils'
const emit = defineEmits(['success', 'register'])

const columns = ref()
const tableData = ref()

const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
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

<script lang="ts">
export default { name: 'BatchResult' }
</script>

<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-table :columns="columns" :data="tableData" />
  </BasicModal>
</template>

<style scoped></style>
