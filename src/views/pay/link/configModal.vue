<script setup lang="ts">
import type { Ref } from 'vue'
import { useApi } from '@/api'
import { isMobile } from '@/utils'
import { BasicModal, useModalInner } from '@cps/modal'
import { ColorPicker } from 'vue-color-kit'

const emit = defineEmits(['success', 'register'])

const formRef = shallowRef()

interface IForm {
  countdown: number
  btnColor: string
  btnAlign: 'center' | 'right' | 'left'
  btnText: string
  showMobile: boolean
  showGrade: boolean
  grade: string[]
  showUserName: boolean
  showSmsCode: boolean
  showProtocol: boolean
}

const form: Ref<IForm> = ref<IForm>({
  countdown: 600,
  btnColor: '#fa2e30',
  btnAlign: 'right',
  btnText: '立即购买',
  showMobile: true,
  showGrade: false,
  showUserName: false,
  showSmsCode: false,
  showProtocol: true,
  grade: [],
})

function changeColor(color) {
  form.value.btnColor = color.hex
}

const curData = ref()
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner(async (data) => {
  setModalProps({ fullscreen: isMobile })
  curData.value = data
  form.value = { ...form.value, ...JSON.parse(data.view_config) }
})
const { payLink } = useApi.pay
async function handleOk() {
  changeOkLoading(true)
  const jsonForm = JSON.stringify(form.value)
  await payLink.update(curData.value.id, { view_config: jsonForm }).finally(() => changeOkLoading(false))
  emit('success', jsonForm)
  closeModal()
}
</script>

<template>
  <BasicModal v-bind="$attrs" title="配置链接" @register="registerModal" @ok="handleOk">
    <a-form ref="formRef" :model="form">
      <a-form-item label="手机号">
        <a-switch v-model="form.showMobile" />
      </a-form-item>
      <a-form-item label="年级选择">
        <a-switch v-model="form.showGrade" />
      </a-form-item>
      <a-form-item label="用户姓名">
        <a-switch v-model="form.showUserName" />
      </a-form-item>
      <a-form-item label="验证码">
        <a-switch v-model="form.showSmsCode" />
      </a-form-item>
      <a-form-item label="用户协议">
        <a-switch v-model="form.showProtocol" />
      </a-form-item>
      <a-form-item label="倒计时(秒)">
        <a-input-number v-model="form.countdown" />
      </a-form-item>
      <a-form-item label="按钮文字">
        <a-input v-model="form.btnText" allow-clear />
      </a-form-item>
      <a-form-item label="按钮位置">
        <a-select v-model="form.btnAlign">
          <a-option value="center">
            中间
          </a-option>
          <a-option value="right">
            右边
          </a-option>
          <a-option value="left">
            左边
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="按钮颜色">
        <ColorPicker
          theme="dark"
          :color="form.btnColor"
          :sucker-hide="true"
          style="width: 218px;"
          @change-color="changeColor"
        />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<style scoped>

</style>
