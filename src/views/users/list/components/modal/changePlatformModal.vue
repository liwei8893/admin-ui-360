<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="更换平台" @ok="handleOk">
    <a-form :model="form" ref="formRef">
      <a-form-item label="新平台" field="platform" :rules="[{ required: true, message: '请选择平台' }]">
        <a-select v-model="form.platform" placeholder="请选择新平台">
          <a-option v-for="item in dictStore.getPlatformDict" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="手机号" field="mobiles" :rules="[{ required: true, message: '请输入手机号' }]">
        <a-textarea v-model="form.mobiles" placeholder="请输入手机号,回车换行" allow-clear auto-size />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<script lang="ts">
export default {
  name: 'ChangePlatformModal',
}
</script>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@/components/modal'
import { isMobile } from '@/utils'
import { ref, shallowRef } from 'vue'
import { useDictStore } from '@/store'
import { useApi } from '@/api'

const form = ref({ platform: '', mobiles: '' })

const dictStore = useDictStore()

const emit = defineEmits(['success', 'register'])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async data => {
  setModalProps({ width: isMobile ? '100%' : '80%' })
})

const formRef = shallowRef()
const handleOk = async () => {
  const err = await formRef.value.validate()
  if (err) {
    return
  }
  const mobiles = form.value.mobiles
    .replace(/\n|\r\n/g, ',')
    .split(',')
    .filter(s => s && s.trim())
  const { data } = await useApi.users.user.batchChangePlatform({ platform: form.value.platform, mobiles })
  closeModal()
  emit('success', data)
}
</script>

<style scoped></style>
