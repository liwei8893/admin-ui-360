<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link v-auth="['course:history:index']" type="primary" @click="onAudit(record)">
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
import FormModal from '@/views/order/summary/components/FormModal.vue'
import { ListColumns, ListCrud } from '@/views/order/summary/data'

const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({ ...ListCrud })

const columns = reactive<BasicColumn[]>([...ListColumns])

const [registerModal, { openModal }] = useModal()
function onAudit(record) {
  if (!record.id || !record.user_id)
    return Message.error('订单信息错误,请联系管理员!')

  openModal(true, { orderId: record.id, userId: record.user_id, users: record.users })
}

function handleSuccess() {
  crudRef.value.refresh()
}
</script>

<script lang="tsx">
export default { name: 'order:summary' }
</script>
