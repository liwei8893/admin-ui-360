<template>
  <BasicModal v-bind="$attrs" title="更换购买年级" :on-before-ok="handleBeforeOk" @register="registerModal" @ok="handleOk">
    <a-form ref="formRef" :model="form">
      <a-form-item field="type" label="变更类型">
        <a-radio-group v-model="form.type">
          <a-radio :value="0">
            重置
          </a-radio>
          <a-radio :value="1">
            增加
          </a-radio>
          <a-radio :value="2">
            删除
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="课程名称">
        <a-input v-model="form.courseTitle" readonly />
      </a-form-item>
      <a-form-item label="年级" field="grade">
        <a-select v-model="form.grade" placeholder="请选择新年级" multiple>
          <a-option v-for="item in dictStore.getGradeDict" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="科目" field="subject">
        <a-select v-model="form.subject" placeholder="请选择新科目" multiple>
          <a-option v-for="item in dictStore.getSubjectDict" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<script lang="ts" setup>
import { Message } from '@arco-design/web-vue'
import { BasicModal, useModalInner } from '@/components/modal'
import { isMobile } from '@/utils'
import { useDictStore } from '@/store'
import { useApi } from '@/api'

const emit = defineEmits(['success', 'register'])

interface FormType {
  grade: number[]
  subject: number[]
  courseId?: number
  courseTitle: string
  type: 0 | 1 | 2
}
const form = ref<FormType>({ grade: [], subject: [], courseId: undefined, courseTitle: '', type: 0 })

const dictStore = useDictStore()
const orderIds = ref<number[]>([])
const [registerModal, { setModalProps, closeModal }] = useModalInner((data) => {
  setModalProps({ width: isMobile ? undefined : '600px', fullscreen: isMobile })
  form.value.courseTitle = data.info?.title ?? ''
  form.value.courseId = data.info?.id ?? ''
  orderIds.value = data.ids
})

const formRef = shallowRef()
const handleBeforeOk = async () => {
  const params = {
    ids: orderIds.value,
    courseId: form.value.courseId,
    grade: form.value.grade,
    subject: form.value.subject,
    type: form.value.type,
  }
  try {
    await useApi.course.history.batchChangeGrade(params)
    Message.success('修改成功!')
    return true
  }
  catch (e) {
  }
  return false
}
const handleOk = async () => {
  closeModal()
  emit('success')
}
</script>

<script lang="ts">
export default { name: 'ChangeGradeModal' }
</script>

<style scoped></style>
