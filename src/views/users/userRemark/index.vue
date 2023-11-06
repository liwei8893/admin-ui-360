<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link @click="showDetail(record)">
          <icon-eye /> 详细
        </a-link>
      </template>
    </MaCrud>
    <a-drawer v-model:visible="detailVisible" width="1000px" :footer="false">
      <template #title>
        消息详情
      </template>
      <a-typography>
        <a-typography-paragraph class="text-right" style="font-size: 13px; color: var(--color-text-3)">
          <a-space size="large">
            <span>创建时间：{{ record?.created_at }}</span>
          </a-space>
        </a-typography-paragraph>
        <a-typography-paragraph>
          <div v-html="record?.remark" />
        </a-typography-paragraph>
      </a-typography>
    </a-drawer>
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { ListColumns, ListCrud } from './data'

const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({ ...ListCrud })

const columns = reactive<BasicColumn[]>([...ListColumns])

const record = ref({})
const detailVisible = ref(false)
function showDetail(value: object) {
  record.value = value
  detailVisible.value = true
}
</script>

<script lang="tsx">
export default { name: 'users:userRemark' }
</script>
