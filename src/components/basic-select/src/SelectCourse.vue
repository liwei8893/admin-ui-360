<script lang="tsx" setup>
import type { TagData } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { BasicModal, useModalInner } from '@cps/modal'
import { useVModel } from '@vueuse/core'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { isMobile } from '@/utils'

const props = defineProps<{
  component?: BasicColumn['component']
  modelValue?: string[] | number[]
}>()
const emit = defineEmits(['ok', 'register', 'update:modelValue'])
const modelValue = useVModel(props, 'modelValue', emit)
const tagData = ref<TagData[]>([])

const selected = ref([])

const crudRef = shallowRef()
const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: false,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.basis.getList,
  autoRequest: false,
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.select = 'id,title,price,course_title'
    params.withBasisGrade = true
  },
  isDbClickEdit: false,
  ...unref(props).component?.crud,
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  ...unref(props).component?.columns ?? [
    {
      title: 'ID',
      dataIndex: 'id',
      formType: 'input',
      search: true,
      width: 90,
    },
    {
      title: '标题',
      dataIndex: 'title',
      formType: 'input',
      search: true,
      width: 180,
    },
    {
      title: '价格',
      dataIndex: 'price',
      search: false,
      width: 110,
    },
    {
      title: '课程类型',
      dataIndex: 'course_title',
      formType: 'select',
      dict: { data: dictStore.getDict?.courseBasisType, translation: true, props: { label: 'title', value: 'key' } },
      search: true,
      width: 100,
    },
    {
      title: '年级',
      dataIndex: 'grade',
      formType: 'select',
      multiple: true,
      dict: { data: dictStore.getDict?.grade, translation: true, props: { label: 'title', value: 'key' } },
      search: true,
      width: 100,
      editDefaultValue: (record) => {
        return record.basis_grade?.map(item => item.key)
      },
      customRender: ({ record }) => {
        return <span>{record.basis_grade?.map(item => item.title).join()}</span>
      },
    },
    {
      title: '科目',
      dataIndex: 'subject_id',
      formType: 'select',
      search: true,
      dict: { data: dictStore.getDict?.subject, translation: true, props: { label: 'title', value: 'key' } },
      width: 100,
    },
    {
      title: '单独购买',
      dataIndex: 'is_give',
      formType: 'select',
      search: true,
      hide: true,
      width: 100,
      addDisplay: false,
      dict: {
        data: [
          { title: '是', key: 1 },
          { title: '否', key: 0 },
        ],
        translation: true,
        props: { label: 'title', value: 'key' },
      },
    },
  ],
])

watch(modelValue, () => {
  if (!modelValue.value?.length)
    return

  initRecord(modelValue.value)
  if (!crudRef.value.getTableData().length) {
    selected.value = modelValue.value as never[]
  }
})

async function initRecord(id: string[] | number[]) {
  const { data } = await useApi.course.basis.getList({ id })
  tagData.value = data.items.map((item) => {
    return {
      label: item.title,
      value: item.id,
      closable: true,
    }
  })
}

const [registerModal, { setModalProps, closeModal }] = useModalInner()
function openModal() {
  setModalProps({ title: '选择课程', width: isMobile ? '100%' : '1200px', visible: true })
  crudRef.value.requestData()
}

async function handleOk() {
  modelValue.value = selected.value
  closeModal()
}

function handleTagChange(data: TagData[]) {
  modelValue.value = data.map(item => item.value) as number[]
}
</script>

<script lang="tsx">
export default { name: 'SelectCourse' }
</script>

<template>
  <div class="w-full">
    <div class="w-full flex space-x-2">
      <a-input-tag
        v-model="tagData" placeholder="请选择" :readonly="props.component?.props?.readonly ?? false"
        :max-tag-count="props.component?.props?.maxTagCount ?? 0"
        @change="handleTagChange"
      />
      <a-button type="primary" @click="openModal()">
        <icon-select-all />选择
      </a-button>
    </div>
    <BasicModal v-bind="$attrs" @close="closeModal" @ok="handleOk" @register="registerModal">
      <ma-crud ref="crudRef" v-model:selected-keys="selected" :columns="columns" :crud="crud" />
    </BasicModal>
  </div>
</template>

<style scoped></style>
