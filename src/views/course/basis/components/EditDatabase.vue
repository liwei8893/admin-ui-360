<script setup lang="ts">
import Resource from '@cps/basic-select/src/components/Resource.vue'

const emit = defineEmits<{
  (e: 'refresh'): void
}>()
interface FormType {
  id?: number
  periods_id?: number
  course_basis_id?: number
  file_id?: number
  file_name?: string
  sort?: number
}
const formInit: FormType = {
  id: undefined,
  periods_id: undefined,
  course_basis_id: undefined,
  file_id: undefined,
  file_name: '',
  sort: 0,
}
const { form, reset, send } = useForm((form) => {
  if (form.id) {
    return useApi.course.coursePeriodsFile.update(form.id, form)
  }
  return useApi.course.coursePeriodsFile.save(form)
}, {
  initialForm: formInit,
})

const showModal = ref(false)
const showResource = ref(false)
const formRef = useTemplateRef('formRef')
async function handleOk(done: (closed: boolean) => void) {
  if (!form.value.periods_id) {
    Message.error('请选择课时')
    done(false)
    return
  }
  const err = await formRef.value?.validate()
  if (err) {
    done(false)
    return
  }
  await send()
  Message.success('保存成功')
  emit('refresh')
  done(true)
}

function open(periodId: number, record?: Recordable, courseBasisId?: number) {
  showModal.value = true
  form.value.periods_id = periodId
  form.value.course_basis_id = courseBasisId ?? record?.course_basis_id
  if (record) {
    form.value = {
      id: record.id,
      periods_id: record.periods_id,
      course_basis_id: record.course_basis_id ?? courseBasisId,
      file_id: record.file_id,
      file_name: record.file_name,
      sort: record.sort,
    }
  }
}
function handleClose() {
  reset()
}

const fileUrl = ref('')
const fileData = ref<Recordable>({})
function handleResourceChange(data: Recordable) {
  fileData.value = data
}
function handleResourceOk() {
  form.value.file_id = fileData.value.id
  form.value.file_name = fileData.value.origin_name
  showResource.value = false
}

defineExpose({
  open,
})
</script>

<template>
  <a-modal v-model:visible="showModal" title="关联资料" :width="800" v-bind="$attrs" :on-before-ok="handleOk" @close="handleClose">
    <a-form ref="formRef" :model="form">
      <a-form-item label="选择文件" field="file_id" :rules="{ required: true, message: '请选择文件' }">
        <a-button type="primary" @click="showResource = true">
          选择文件
        </a-button>
      </a-form-item>
      <a-form-item label="文件ID" field="file_id" :rules="{ required: true, message: '请选择文件' }">
        <a-input-number v-model="form.file_id" disabled />
      </a-form-item>
      <a-form-item label="文件名称" field="file_name" :rules="{ required: true, message: '请输入文件名' }">
        <a-input v-model="form.file_name" />
      </a-form-item>
      <a-form-item label="排序">
        <a-input-number v-model="form.sort" />
      </a-form-item>
    </a-form>
    <a-modal v-model:visible="showResource" title="选择文件" fullscreen @ok="handleResourceOk">
      <Resource v-if="showResource" v-model="fileUrl" mime-type="application" @change="handleResourceChange" />
    </a-modal>
  </a-modal>
</template>

<style scoped>

</style>
