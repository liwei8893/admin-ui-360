<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="更换手机号" @ok="handleOk">
    <a-form :model="form" ref="formRef">
      <div class="flex mb-[20px]">
        <span class="ml-[47px]">学生姓名</span>
        <span class="ml-[26px]">{{ userInfo?.user_name }}</span>
      </div>
      <div class="flex mb-[20px]">
        <span class="ml-[33px]">当前手机号</span>
        <span class="ml-[26px]">{{ userInfo?.mobile }}</span>
      </div>
      <a-form-item label="新手机号" field="mobile" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-input v-model="form.mobile" placeholder="请输入手机号" allow-clear auto-size />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<script lang="ts">
export default {
  name: 'ChangeMobileModal',
}
</script>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@/components/modal'
import { isMobile } from '@/utils'
import { ref, shallowRef } from 'vue'
import { useApi } from '@/api'
import { Message } from '@arco-design/web-vue'

const form = ref({ mobile: '', userId: undefined })
const userInfo = ref()

const emit = defineEmits(['success', 'register'])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async data => {
  setModalProps({ width: isMobile ? '100%' : '600px' })
  userInfo.value = data.userInfo
  form.value.userId = data.userInfo.id
})

const formRef = shallowRef()
const handleOk = async () => {
  const err = await formRef.value.validate()
  if (err) {
    return
  }
  if (form.value.mobile.trim() === userInfo.value.mobile) {
    Message.error('新手机号不能和老手机号一样,请检查!')
    return
  }
  const { data, message } = await useApi.users.user.changeMobile(form.value)
  Message.success(message)
  closeModal()
  emit('success', data)
}
</script>

<style scoped></style>
