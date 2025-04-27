<script setup lang="ts">
import type { PayLink } from '@/api/pay/typing.ts'
import { useDictStore } from '@/store'

const form = defineModel<PayLink>('form')
const formRef = useTemplateRef('formRef')
const dictStore = useDictStore()
</script>

<template>
  <a-form v-if="form" ref="formRef" :model="form">
    <a-form-item label="备注">
      <a-input v-model="form.remark" placeholder="请输入备注" allow-clear />
    </a-form-item>
    <a-form-item label="关联平台">
      <a-select v-model="form.platform" placeholder="请选择关联的平台">
        <a-option v-for="opt in dictStore.getPlatformDict" :key="opt.id" :value="opt.key">
          {{ opt.title }}
        </a-option>
      </a-select>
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
