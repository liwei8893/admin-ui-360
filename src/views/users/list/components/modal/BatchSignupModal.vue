<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import { useApi } from '@/api'
import { BasicModal, useModalInner } from '@/components/modal'
import { cloneDeep } from '@/utils'
import { SignupColumns, SignupCrud } from '@/views/users/list/components/modal/data'

const emit = defineEmits(['success', 'register'])
const crudRef = ref()
const crud = reactive<BasicCrud>({ ...SignupCrud })
const columns = reactive<BasicColumn[]>([...SignupColumns])
columns[0].search = false

const mobiles = ref()
const [registerModal, { closeModal, changeOkLoading }] = useModalInner(() => {
  crudRef.value.requestData()
})

const selected = ref([])

async function handleOk() {
  try {
    changeOkLoading(true)
    const tableData = cloneDeep(crudRef.value.getTableData()).filter(item => selected.value.includes(item.id as never))
    if (!tableData.length) {
      Message.error('请勾选报名课程')
      return
    }

    const courses = tableData.map((item) => {
      item.course_signup = item.course_signup.map(signup => signup.id)
      return item
    })
    const params = {
      courses,
      mobiles: mobiles.value.split(' '),
    }
    const res = await useApi.orders.signup.batchAdminSave(params)
    res.success && Message.success(res.message)
    // 重置数据
    mobiles.value = ''
    crudRef.value.tableRef.selectAll(false)
    closeModal()
    emit('success')
  }
  finally {
    changeOkLoading(false)
  }
}
</script>

<template>
  <BasicModal title="批量报名" v-bind="$attrs" fullscreen @ok="handleOk" @register="registerModal">
    <a-form-item label="手机号">
      <a-input v-model="mobiles" allow-clear />
    </a-form-item>
    <ma-crud ref="crudRef" v-model:selected-keys="selected" :columns="columns" :crud="crud">
      <template #day="{ record }">
        <a-radio-group v-model="record.day">
          <a-radio :value="365" class="w-[40px]">
            一年
          </a-radio>
          <a-radio :value="730" class="w-[40px]">
            二年
          </a-radio>
          <a-radio :value="1095" class="w-[40px]">
            三年
          </a-radio>
        </a-radio-group>
        <a-input-number v-model="record.day" class="w-[90px]" hide-button placeholder="天数" />
      </template>
      <template #real_year="{ record }">
        <a-input-number v-model="record.real_year" class="w-[80px]" hide-button placeholder="年数" />
      </template>
    </ma-crud>
  </BasicModal>
</template>

<style scoped></style>
