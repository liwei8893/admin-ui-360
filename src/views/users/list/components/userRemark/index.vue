<script setup lang="tsx">
import type { UserRemarkModel } from '@/api/users/remark.ts'
import type { UserInfoType } from '@/types/users'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { ListColumns, ListCrud } from './data'

const props = defineProps<{ userInfo?: UserInfoType }>()

const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({ ...ListCrud })

const columns = reactive<BasicColumn[]>([...ListColumns])
crud.requestParams = {
  user_id: props.userInfo?.id,
}

const record = ref<UserRemarkModel>()
const detailVisible = ref(false)
function showDetail(value: UserRemarkModel) {
  record.value = value
  detailVisible.value = true
}
function handleBeforeAddAndEdit(params) {
  if (params?.type === 1)
    params.after_sale_type = null
}
crud.beforeAdd = (params) => {
  params.user_id = props.userInfo?.id
  handleBeforeAddAndEdit(params)
}
crud.beforeEdit = (params) => {
  handleBeforeAddAndEdit(params)
}
</script>

<template>
  <div class="min-h-full justify-between px-4">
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

<style scoped>

</style>
