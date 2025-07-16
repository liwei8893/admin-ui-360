<script setup lang="ts">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { BasicModal, useModalInner } from '@cps/modal'
import { useApi } from '@/api'

defineOptions({ name: 'DetailModal' })
const emit = defineEmits(['ok', 'register'])

const crudRef = ref()
const crud = reactive<BasicCrud>({ autoRequest: false, api: useApi.sta.courseHitsDetail })
const columns = reactive<BasicColumn[]>([
  {
    dataIndex: 'title',
    title: '章节名称',
    width: 130,
  },
  {
    dataIndex: 'real_hits',
    title: '点击量',
    formType: 'input',
    width: 130,
  },
])
const id = ref()
const [registerModal, { setModalProps, closeModal }] = useModalInner((data) => {
  setModalProps({ title: '点击量详情', fullscreen: true })
  id.value = data.course_basis_id
  crud.requestParams = { id: id.value }
  crudRef.value.requestData()
})
function handleOk() {
  closeModal()
  emit('ok')
}
</script>

<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </BasicModal>
</template>

<style scoped>

</style>
