<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" v-model:selected-keys="selecteds" :crud="crud" :columns="columns">
      <template #tableAfterButtons>
        <MaUser v-model="adminIds" v-auth="['order:summary:setSummaryAdmin']" only-id text="分配用户" :row-selection="{ type: 'radio' }" :request-params="{ role_id: 'HDRY' }" @success="onAssign" />
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-link v-auth="['order:summary:save']" type="primary" @click="onAudit(record)">
          核单
        </a-link>
      </template>
    </MaCrud>
    <FormModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>

<script setup lang="tsx">
import { Message } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'
import { useApi } from '@/api'
import FormModal from '@/views/order/summary/components/FormModal.vue'
import { ListColumns, ListCrud } from '@/views/order/summary/data'

const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({ ...ListCrud })

const columns = reactive<BasicColumn[]>([...ListColumns])
const selecteds = ref([])
const adminIds = ref()

async function onAssign() {
  if (!selecteds.value.length) {
    Message.error('未选择待分配的学员')
    return
  }
  const adminId = adminIds.value[0]
  const orderIds = selecteds.value
  await useApi.orders.orderSummary.setSummaryAdmin({
    adminId,
    orderIds,
  })
  Message.success('分配成功')
  handleSuccess()
  selecteds.value = []
}
const [registerModal, { openModal }] = useModal()
function onAudit(record) {
  if (!record.id || !record.user_id)
    return Message.error('订单信息错误,请联系管理员!')

  openModal(true, { orderId: record.id, userId: record.user_id, users: record.users })
}

function handleSuccess() {
  crudRef.value?.refresh()
}
</script>

<script lang="tsx">
export default { name: 'order:summary' }
</script>
