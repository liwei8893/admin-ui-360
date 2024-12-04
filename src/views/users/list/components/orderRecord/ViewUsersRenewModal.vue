<script lang="tsx" setup>
import type { TableColumnData } from '@arco-design/web-vue'
import type { BasicColumn } from '@cps/ma-crud/types'
import type { Ref } from 'vue'
import { useApi } from '@/api'
import { isMobile } from '@/utils'
import { auth } from '@/utils/common'
import { Message } from '@arco-design/web-vue'
import CustomRender from '@cps/ma-crud/js/custom-render'
import { BasicModal, useModalInner } from '@cps/modal'

const emit = defineEmits(['ok', 'register'])

const tableData: Ref<any[]> = ref([])

const isEdit = ref(false)
const curRowIndex = ref(0)
const loading = ref(false)
const isDeleteAuth = auth('order:deleteRenew')
async function edit(record, rowIndex) {
  curRowIndex.value = rowIndex
  if (isEdit.value) {
    loading.value = true
    const params = { id: record.id, money: +record.money, real_year: record.real_year }
    await useApi.orders.order.editRenew(params).finally(() => loading.value = false)
    Message.success('编辑成功!')
    isEdit.value = !isEdit.value
    emit('ok')
    return
  }

  isEdit.value = !isEdit.value
}
function cancelEdit() {
  isEdit.value = false
}
async function onDelete(record, rowIndex) {
  const params = { id: record.id }
  await useApi.orders.order.deleteRenew(params)
  tableData.value.splice(rowIndex, 1)
  Message.success('删除成功!')
}

const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  setModalProps({ title: '变更记录', width: isMobile ? undefined : '1200px', fullscreen: isMobile })
  tableData.value = data.renew
})
function handleOk() {
  closeModal()
}
type CusTableColumnData = TableColumnData & Pick<BasicColumn, 'customRender'>
const columns: CusTableColumnData[] = reactive([
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 180,
  },
  {
    title: '续费金额',
    dataIndex: 'money',
    width: 100,
    customRender: ({ record, rowIndex }) => {
      const editDom = () => (<a-input v-model={record.money}>{record.money}</a-input>)
      return (isEdit.value && rowIndex === curRowIndex.value) ? editDom() : record.money
    },
  },
  {
    title: '续费开始时间',
    dataIndex: 'indate_start',
    width: 180,
  },
  {
    title: '续费截止时间',
    dataIndex: 'indate_end',
    width: 180,
  },
  {
    title: '续费年数',
    dataIndex: 'real_year',
    width: 100,
    customRender: ({ record, rowIndex }) => {
      const editDom = () => (<a-input-number v-model={record.real_year}>{record.real_year}</a-input-number>)
      return (isEdit.value && rowIndex === curRowIndex.value) ? editDom() : record.real_year
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    customRender: ({ record }) => {
      const color = ['arcoblue', 'red']
      return (
        <A-Tag color={color[record.status]} bordered>
          {record.status === 1 ? '续费' : '修改有效期'}
        </A-Tag>
      )
    },
  },
  {
    title: '审核状态',
    dataIndex: 'audit_status',
    width: 100,
    customRender: ({ record }) => {
      const color = ['orange', 'arcoblue', 'red']
      const label = ['通过', '待审核', '不通过']
      return (
        <A-Tag color={color[record.audit_status]} bordered>
          {label[record.audit_status]}
        </A-Tag>
      )
    },
  },
  {
    title: '操作人',
    dataIndex: 'created_name',
    width: 130,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    width: 130,
  },
  {
    title: '操作',
    dataIndex: 'operation',
    width: 160,
    fixed: isMobile ? undefined : 'right',
  },
])
</script>

<script lang="tsx">
export default { name: 'ViewUsersRenewModal' }
</script>

<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-table :columns="columns" :data="tableData" :scrollbar="true" :scroll="{ x: '100%', y: '100%' }">
      <template #columns>
        <a-table-column
          v-for="row in columns" :key="row.dataIndex" :width="row.width" :fixed="row.fixed" :title="row.title" :data-index="row.dataIndex"
          align="center"
        >
          <template #cell="{ record, column, rowIndex }">
            <template v-if="row.customRender">
              <CustomRender
                :column="column"
                :record="record"
                :custom-render="row.customRender"
                :row-index="rowIndex"
              />
            </template>
            <template v-else-if="row.dataIndex === 'operation'">
              <a-link v-show="!isEdit" v-auth="['order:editRenew']" @click="edit(record, rowIndex)">
                编辑
              </a-link>
              <a-link v-show="isEdit && (curRowIndex === rowIndex)" @click="cancelEdit()">
                取消
              </a-link>
              <a-link v-show="isEdit && (curRowIndex === rowIndex)" :loading="loading" @click="edit(record, rowIndex)">
                保存
              </a-link>
              <a-popconfirm v-if="isDeleteAuth" content="确定要删除该条数据吗?" @ok="onDelete(record, rowIndex)">
                <a-link v-auth="['order:deleteRenew']">
                  删除
                </a-link>
              </a-popconfirm>
            </template>
            <template v-else>
              {{ record[row.dataIndex] }}
            </template>
          </template>
        </a-table-column>
      </template>
    </a-table>
  </BasicModal>
</template>

<style scoped></style>
