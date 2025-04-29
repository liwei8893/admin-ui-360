<script setup lang="ts">
import type { CallRecord } from '@/api/crm/callRecord.ts'
import { useApi } from '@/api'

const emit = defineEmits<{
  (e: 'success'): void
}>()
const formRef = useTemplateRef('formRef')
const showModal = ref(false)
const form = ref<CallRecord>()
function open(data: CallRecord) {
  showModal.value = true
  form.value = { ...data }
}
async function handleOk(done: (closed: boolean) => void) {
  if (!form.value) {
    return
  }
  try {
    await formRef.value?.validate()
    await useApi.crm.callRecord.update(form.value.id, {
      next_followup_date: form.value.next_followup_date,
      followup_content: form.value.followup_content,
      followup_type: form.value.followup_type,
    })
    emit('success')
    done(true)
  }
  catch {
    done(false)
  }
}
function handleClose() {
  emit('success')
}
defineExpose({
  open,
})
</script>

<template>
  <a-modal v-model:visible="showModal" title="跟进记录" width="800px" :on-before-ok="handleOk" @close="handleClose">
    <a-form v-if="form" ref="formRef" :model="form" size="small">
      <a-form-item label="跟进类型" field="followup_type" :rules="[{ required: true, message: '请选择跟进类型' }]">
        <a-select v-model="form.followup_type" placeholder="请选择跟进类型">
          <a-option :value="1">
            日常维护
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="跟进内容" field="followup_content" :rules="[{ required: true, message: '请填写跟进内容' }]">
        <a-textarea v-model="form.followup_content" placeholder="请填写跟进内容" />
      </a-form-item>
      <a-form-item label="下次跟进时间" field="next_followup_date" :rules="[{ required: true, message: '请选择下次跟进时间' }]">
        <a-date-picker v-model="form.next_followup_date" show-time placeholder="请选择下次跟进时间" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<style scoped>

</style>
