<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-table :columns="columns" :data="tableData">
      <template #columns>
        <a-table-column
          v-for="row in columns" :key="row.dataIndex" :title="row.title" :data-index="row.dataIndex"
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
            <template v-else>
              {{ record[row.dataIndex] }}
            </template>
          </template>
        </a-table-column>
      </template>
    </a-table>
  </BasicModal>
</template>

<script lang="tsx" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import CustomRender from '@cps/ma-crud/js/custom-render'
import { isMobile } from '@/utils'

const emit = defineEmits(['ok', 'register'])

const tableData = ref([])

const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  setModalProps({ title: '变更记录', width: isMobile ? '100%' : '1200px' })
  tableData.value = data.renew
})
const handleOk = () => {
  closeModal()
}

const columns = reactive([
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '续费金额',
    dataIndex: 'money',
  },
  {
    title: '续费开始时间',
    dataIndex: 'indate_start',
  },
  {
    title: '续费截止时间',
    dataIndex: 'indate_end',
  },
  {
    title: '续费年数',
    dataIndex: 'real_year',
  },
  {
    title: '状态',
    dataIndex: 'status',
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
  },
  {
    title: '备注',
    dataIndex: 'remark',
  },
])
</script>

<script lang="tsx">
export default { name: 'ViewUsersRenewModal' }
</script>

<style scoped></style>
