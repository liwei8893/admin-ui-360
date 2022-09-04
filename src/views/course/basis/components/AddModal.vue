<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="新增课程" @ok="handleOk">
    <a-form :model="form" ref="formRef">
      <a-form-item label="课程分类" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
      <a-form-item label="课程标题" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
      <a-form-item label="课程封面" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
      <a-form-item label="课程价格" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
      <a-form-item label="选择年级" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
      <a-form-item label="选择科目" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
      <a-form-item label="主讲名师" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
      <a-form-item label="课程详情" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<script lang="ts">
export default { name: 'AddModal' }
</script>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import { isMobile } from '@/utils'
import { ref, shallowRef } from 'vue'

const form = ref({ mobile: '', userId: undefined })

const emit = defineEmits(['success', 'register'])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async data => {
  setModalProps({ width: isMobile ? '100%' : '600px' })
})

const formRef = shallowRef()
const handleOk = async () => {
  const err = await formRef.value.validate()
  if (err) {
    return
  }
  emit('success')
  closeModal()
}
</script>

<style scoped></style>
