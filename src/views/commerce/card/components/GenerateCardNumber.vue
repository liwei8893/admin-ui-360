<template>
  <BasicModal title="生成卡号" v-bind="$attrs" @ok="handleOk" @register="registerModal">
    <a-form :model="form">
      <a-form-item label="关联课程">
        <SelectCourseOne v-model="form.course_id" :component="selectCourseProps" />
      </a-form-item>
      <a-form-item label="生成数量">
        <a-input-number v-model="form.num" allow-clear />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<script setup lang="ts">
import { Message } from '@arco-design/web-vue'
import { jsonToSheetXlsx } from '@cps/excel'
import type { BasicColumn } from '@cps/ma-crud/types'
import { BasicModal, useModalInner } from '@cps/modal'
import { useApi } from '@/api'

const emit = defineEmits(['success', 'register'])
const selectCourseProps = ref<BasicColumn['component']>({
  crud: {
    requestParams: {
      course_title: 64,
      pageSize: 20,
    },
  },
})
const form = ref({
  num: 1,
  course_id: 0,
})
const [registerModal, { closeModal, changeOkLoading }] = useModalInner(() => {
})
async function handleOk() {
  if (form.value.course_id === 0) {
    Message.error('请选择课程!')
    return
  }
  changeOkLoading(true)
  const res = await useApi.commerce.commerceCard.generateCard(form.value).finally(() => {
    changeOkLoading(false)
  })
  Message.success('正在生成Excel,请等待!')
  jsonToSheetXlsx({
    data: res.data,
    filename: '卡号生成.xlsx',
  })
  closeModal()
  emit('success')
}
</script>

<style scoped>

</style>
