<script setup lang="ts">
import type { UserRemarkModel } from '@/api/users/remark.ts'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { Message } from '@arco-design/web-vue'

const emit = defineEmits<{
  (type: 'submit'): void
}>()
const dictStore = useDictStore()

const showModal = ref(false)
function initForm(): Partial<UserRemarkModel> {
  return {
    created_at: '',
    created_by: undefined,
    has_completed: undefined,
    id: undefined,
    type: undefined,
    updated_at: '',
    user_id: undefined,
    remark: '',
  }
}
const formData = ref<Partial<UserRemarkModel>>(initForm())

const isEdit = computed(() => !!formData.value.id)
const title = computed(() => formData.value?.id ? '编辑备注' : '新增备注')

function openModal(data?: Partial<UserRemarkModel>) {
  if (data) {
    formData.value = data
  }
  showModal.value = true
}

function handleClose() {
  formData.value = initForm()
}

const formRef = useTemplateRef('formRef')
async function handleSubmit(done: (closed: boolean) => void) {
  const err = await formRef.value?.validate()
  if (err) {
    return false
  }
  if (isEdit.value) {
    await useApi.users.remark.update(formData.value.id, formData.value)
    Message.success('更新成功')
    emit('submit')
    done(true)
  }
  else {
    await useApi.users.remark.save(formData.value)
    Message.success('保存成功')
    emit('submit')
    done(true)
  }
  return true
}
defineExpose({
  openModal,
})
</script>

<template>
  <a-modal v-model:visible="showModal" :title="title" :on-before-ok="handleSubmit" width="80%" @close="handleClose">
    <a-form ref="formRef" :model="formData">
      <a-form-item label="备注类型" required field="type" :rules="[{ required: true, message: '请选择备注类型' }]">
        <a-radio-group v-model="formData.type">
          <a-radio placeholder="请选择备注类型" :value="1">
            常规
          </a-radio>
          <a-radio placeholder="请选择备注类型" :value="2">
            售后
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item v-if="formData.type === 2" label="售后类型" required field="after_sale_type" :rules="[{ required: true, message: '请选择售后类型' }]">
        <a-radio-group v-model="formData.after_sale_type">
          <a-radio v-for="item in dictStore.getDict?.AfterSaleType" :key="item.key" placeholder="请选择售后类型" :value="item.key">
            {{ item.title }}
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item v-if="formData.type === 2" label="售后状态" required field="has_completed" :rules="[{ required: true, message: '请选择售后状态' }]">
        <a-radio-group v-model="formData.has_completed">
          <a-radio placeholder="请选择售后状态" :value="0">
            未完成
          </a-radio>
          <a-radio placeholder="请选择售后状态" :value="1">
            已完成
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="备注" required field="remark" :rules="[{ required: true, message: '请输入备注' }]">
        <ma-editor v-model="formData.remark" placeholder="请输入备注" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<style scoped>

</style>
