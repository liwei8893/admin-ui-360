<script setup lang="ts">
import type { ViewConfig } from '@/api/pay/typing.ts'
import { ColorPicker } from 'vue-color-kit'

const formRef = shallowRef()

const form = ref<ViewConfig>({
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
</script>

<template>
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
</template>

<style scoped>

</style>
