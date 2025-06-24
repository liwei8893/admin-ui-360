<script setup lang="ts">
import type { UserSaveParams } from '@/api/users/users.ts'
import { useApi } from '@/api'
import { isMobile } from '@/utils'

const emit = defineEmits<{
  (e: 'ok'): void
}>()

const initForm: UserSaveParams = {
  id: undefined,
  mobile: '',
  user_name: '',
  platform: '',
  grade_id: '',
  user_type: '1',
  status: '1',
  remark: '',
}
const { form, reset, send } = useForm((form) => {
  if (form.id) {
    return useApi.users.user.update(form.id, form)
  }
  return useApi.users.user.save(form)
}, { initialForm: initForm })

const showModal = ref(false)
const title = computed(() => form.value.id ? '编辑用户' : '添加用户')
const isEdit = computed(() => !!form.value.id)
const dictStore = useDictStore()
const formRef = useTemplateRef('formRef')
const rules = {
  mobile: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { match: /^1[3-9|]\d{9}$/, message: '请输入正确的手机号码' },
    { validator: (value, cb) => {
      return new Promise<void>((resolve) => {
        if (!value) {
          resolve()
          return
        }

        useApi.users.user.hasMobile(value).then((res) => {
          if (res.data.status)
            cb('手机号已存在')

          resolve()
        })
      })
    }, message: '手机号已存在' },
  ],
  platform: [
    { required: true, message: '请选择平台', trigger: 'change' },
  ],
  grade_id: [{ required: true, message: '年级必填', trigger: 'change' }, {
    validator: (value, cb) => {
      if (value === '0')
        cb('年级必填')
    },
  }],
  user_type: [
    { required: true, message: '请选择用户类型', trigger: 'change' },
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' },
  ],
}

async function handleOk(done: (status: boolean) => void) {
  // 验证表单
  const validate = isEdit.value ? await formRef.value.validateField(['platform', 'grade_id', 'user_type', 'status']) : await formRef.value.validate()
  if (validate) {
    done(false)
    return
  }
  await send()
  emit('ok')
  Message.success('提交成功!')
  done(true)
}

function openModal(data?: Recordable) {
  showModal.value = true
  if (data) {
    form.value = {
      ...initForm,
      id: data.id,
      mobile: data.mobile,
      user_name: data.user_name,
      platform: data.platform,
      grade_id: data.grade_id,
      user_type: data.user_type,
      status: data.status,
      remark: data.remark,
    }
  }
}

function handleClose() {
  formRef.value?.clearValidate()
  reset()
}

defineExpose({
  openModal,
})
</script>

<template>
  <a-modal v-model:visible="showModal" :title="title" width="600px" :fullscreen="isMobile" :on-before-ok="handleOk" :mask-closable="false" @close="handleClose">
    <a-form ref="formRef" :model="form" :rules="rules">
      <a-form-item label="用户名" field="user_name">
        <a-input v-model="form.user_name" placeholder="请输入用户名" />
      </a-form-item>
      <a-form-item label="手机号" field="mobile">
        <a-input v-model="form.mobile" placeholder="请输入手机号" :readonly="isEdit" />
      </a-form-item>
      <a-form-item label="所属平台" field="platform">
        <a-select
          v-model="form.platform" :options="dictStore.getPlatformDict.map(item => ({
            label: item.title,
            value: item.key,
          }))" placeholder="请选择平台"
        />
      </a-form-item>
      <a-form-item label="年级" field="grade_id">
        <a-select v-model="form.grade_id" :options="dictStore.getDict?.grade.toOption()" placeholder="请选择年级" />
      </a-form-item>
      <a-form-item label="用户类型" field="user_type">
        <a-select v-model="form.user_type" :options="dictStore.getDict?.userType.toOption()" placeholder="请选择用户类型" />
      </a-form-item>
      <a-form-item label="状态" field="status">
        <a-select
          v-model="form.status" :options="dictStore.getDict?.data_status.toOption()" placeholder="请选择状态"
        />
      </a-form-item>
      <a-form-item label="备注" field="remark">
        <a-textarea v-model="form.remark" placeholder="请输入备注" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<style scoped>

</style>
