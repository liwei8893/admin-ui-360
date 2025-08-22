<script setup lang="ts">
import type { BasicColumn } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import { jsonToSheetXlsx } from '@cps/excel'
import { BasicModal, useModalInner } from '@cps/modal'
import { useApi } from '@/api'

const emit = defineEmits(['success', 'register'])

const dictStore = useDictStore()
const selectCourseProps: BasicColumn['component'] = {
  crud: {
    requestParams: {
      course_title: 64,
      pageSize: 20,
    },
  },
}
const form = ref({
  num: 1,
  course_id: 0,
  days: 0,
  platform: '',
  is_renew: 0,
  card_type: 0,
})
const [registerModal, { closeModal, changeOkLoading }] = useModalInner(() => {
})
async function handleOk() {
  if (form.value.course_id === 0) {
    Message.error('请选择课程!')
    return
  }
  if (!form.value.platform) {
    Message.error('请选择平台编号!')
    return
  }
  if (form.value.days === 0) {
    Message.error('请输入课程有效期!')
    return
  }
  changeOkLoading(true)
  const res = await useApi.commerce.commerceCard.generateCard(form.value).finally(() => {
    changeOkLoading(false)
  })
  Message.success('正在生成Excel,请等待!')
  jsonToSheetXlsx({
    data: res.data.map(item => ({
      card_id: item.card_id,
      link: `https://yk.hgykvip.com/login/card/activate?card_id=${item.card_id}`,
    })),
    filename: '卡号生成.xlsx',
  })
  closeModal()
  emit('success')
}
</script>

<template>
  <BasicModal title="生成卡号" v-bind="$attrs" @ok="handleOk" @register="registerModal">
    <a-form :model="form">
      <a-form-item label="关联课程">
        <SelectCourseOne v-model="form.course_id" :component="selectCourseProps" />
      </a-form-item>
      <a-form-item label="关联平台">
        <a-select v-model="form.platform" :options="dictStore.getPlatformDict.map((item) => ({ label: item.title, value: item.key }))" placeholder="请选择平台" allow-clear />
      </a-form-item>
      <a-form-item label="课程有效期">
        <a-input-number v-model="form.days" placeholder="请输入课程有效期" allow-clear />
      </a-form-item>
      <a-form-item label="生成数量">
        <a-input-number v-model="form.num" allow-clear />
      </a-form-item>
      <a-form-item label="续费类型">
        <a-select
          v-model="form.is_renew" :options="[
            {
              label: '可续费',
              value: 1,
            },
            {
              label: '不可续费',
              value: 0,
            },
          ]" placeholder="请选择续费类型" allow-clear
        />
      </a-form-item>
      <a-form-item label="卡片类型">
        <a-select
          v-model="form.card_type" :options="[
            {
              label: '永久卡片',
              value: 1,
            },
            {
              label: '一次性卡片',
              value: 0,
            },
          ]" placeholder="请选择卡片类型" allow-clear
        />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<style scoped>

</style>
