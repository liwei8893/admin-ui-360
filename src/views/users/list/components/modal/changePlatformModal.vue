<template>
  <BasicModal v-bind="$attrs" title="更换平台" @register="registerModal" @ok="handleOk">
    <a-form ref="formRef" :model="form">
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

<script lang="ts" setup>
import type { Ref } from 'vue'
import { BasicModal, useModalInner } from '@/components/modal'
import { isMobile } from '@/utils'
import { useDictStore } from '@/store'
import { useApi } from '@/api'

const emit = defineEmits(['success', 'register'])

const form: Ref<{
  platform: string
  mobiles: string
}> = ref({ platform: '', mobiles: '' })

const dictStore = useDictStore()

const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner()
onMounted(() => {
  setModalProps({ width: isMobile ? undefined : '600px', fullscreen: isMobile })
})

const formRef = shallowRef()
const handleOk = async () => {
  const err = await formRef.value.validate()
  if (err)
    return

  try {
    changeOkLoading(true)
    const mobiles = form.value.mobiles
      .replace(/\n|\r\n/g, ',')
      .split(',')
      .filter(s => s && s.trim())
    const { data } = await useApi.users.user.batchChangePlatform({
      platform: form.value.platform,
      mobiles,
    })
    closeModal()
    emit('success', data)
  }
  finally {
    changeOkLoading(false)
  }
}
</script>

<script lang="ts">
export default { name: 'ChangePlatformModal' }
</script>

<style scoped></style>
