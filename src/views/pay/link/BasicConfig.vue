<script setup lang="ts">
import type { PayLink } from '@/api/pay/typing.ts'
import type { SelectOptionData } from '@arco-design/web-vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store'

const form = defineModel<Partial<PayLink>>('form')
const formRef = useTemplateRef('formRef')
const dictStore = useDictStore()

const configOpt = ref<SelectOptionData>([])
async function getConfigOptions() {
  const { data } = await useApi.pay.payConfig.getSelect()
  configOpt.value = data.map(item => ({
    label: item.remark,
    value: item.id,
  }))
}
const authOpt = ref<SelectOptionData>([])
async function getAuthOptions() {
  const { data } = await useApi.pay.payAuth.getSelect()
  authOpt.value = data.map(item => ({
    label: item.remark,
    value: item.id,
  }))
}
onMounted(() => {
  getConfigOptions()
  getAuthOptions()
})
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
    <a-form-item label="关联商户">
      <a-select v-model="form.config_id" :options="configOpt" placeholder="请选择关联商户" />
    </a-form-item>
    <a-form-item label="关联公众号">
      <a-select v-model="form.auth_id" :options="authOpt" placeholder="请选择关联公众号" />
    </a-form-item>
  </a-form>
</template>

<style scoped>

</style>
