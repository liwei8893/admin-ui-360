<script lang="tsx" setup>
import type { Form } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { BasicModal, useModalInner } from '@/components/modal'
import { ListColumns, ListCrud } from '@/views/order/summary/detail/data'
import { Message } from '@arco-design/web-vue'
import { cloneDeep } from 'lodash-es'

const emit = defineEmits(['success', 'register'])

const formRef = shallowRef<InstanceType<typeof Form>>()

interface FormType {
  order_id?: number
  user_id?: number
  user_name?: string
  level?: number
  has_wechat?: number
  has_connect?: number
  status?: number
  type?: number
  content?: string
}

const defaultForm: Readonly<FormType> = {
  order_id: undefined,
  user_id: undefined,
  level: undefined,
  has_wechat: undefined,
  has_connect: undefined,
  status: undefined,
  type: undefined,
  content: '',
  user_name: '',
}
const form = ref<FormType>({ ...defaultForm })

const crudRef = ref()

const crud = reactive<BasicCrud>({
  ...cloneDeep(ListCrud),
  edit: { show: false },
  delete: { show: false },
  export: { show: false },
  operationColumn: false,
  showTools: false,
  autoRequest: false,
})
const columns = reactive<BasicColumn[]>(cloneDeep(ListColumns).map((item) => {
  item.search && (item.search = false)
  return item
}))
const [registerModal, { closeModal, changeOkLoading }] = useModalInner((data) => {
  form.value.order_id = data.orderId
  form.value.user_id = data.userId
  form.value.user_name = data.users.user_name
  crud.requestParams = {
    user_id: form.value.user_id,
  }
  crudRef.value.requestData()
})

function resetForm() {
  form.value = { ...defaultForm }
}

async function handleOk() {
  const err = await formRef.value?.validate()
  if (err)
    return

  // 如果微信核单,是否接通电话默认为未接通,是否添加微信默认为添加
  if (form.value.type === 2) {
    form.value.has_connect = 0
    form.value.has_wechat = 1
  }
  changeOkLoading(true)
  const res = await useApi.orders.orderSummary.save(form.value)
  res.success && Message.success(res.message)
  changeOkLoading(false)
  formRef.value?.resetFields()
  formRef.value?.clearValidate()
  resetForm()
  closeModal()
  emit('success')
}
</script>

<template>
  <BasicModal v-bind="$attrs" fullscreen @ok="handleOk" @register="registerModal" @close="resetForm">
    <a-form ref="formRef" :model="form" auto-label-width>
      <a-form-item label="用户名称" field="user_name">
        <a-input v-model="form.user_name" readonly />
      </a-form-item>
      <a-form-item
        field="type" label="核单类型"
        :rules="[{ required: true, message: '请选择核单类型' }]"
      >
        <a-radio-group v-model="form.type">
          <a-radio :value="1">
            电话核单
          </a-radio>
          <a-radio :value="2">
            微信核单
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item
        v-show="form.type === 1"
        field="has_connect" label="电话是否接通"
        :rules="[{ required: false, message: '请选择电话是否接通' }]"
      >
        <a-radio-group v-model="form.has_connect">
          <a-radio :value="0">
            未接通
          </a-radio>
          <a-radio :value="1">
            已接通
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item v-show="form.type === 1" field="has_wechat" label="是否添加微信" :rules="[{ required: false, message: '请选择是否添加微信' }]">
        <a-radio-group v-model="form.has_wechat">
          <a-radio :value="0">
            未添加
          </a-radio>
          <a-radio :value="1">
            已添加
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item field="level" label="用户分类" :rules="[{ required: true, message: '请选择用户分类' }]">
        <a-radio-group v-model="form.level">
          <a-radio :value="1">
            A类
          </a-radio>
          <a-radio :value="2">
            B类
          </a-radio>
          <a-radio :value="3">
            C类
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item field="status" label="核单状态" :rules="[{ required: true, message: '请选择核单状态' }]">
        <a-radio-group v-model="form.status">
          <a-radio :value="0">
            未完成
          </a-radio>
          <a-radio :value="1">
            已完成
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item field="content" label="备注">
        <MaEditor v-model="form.content" />
      </a-form-item>
    </a-form>
    <h2 class="text-xl font-bold">
      历史记录:
    </h2>
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" class="!h-auto" />
  </BasicModal>
</template>

<style scoped></style>
