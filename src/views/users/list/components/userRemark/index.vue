<template>
  <div class="min-h-full justify-between px-4">
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script setup lang="ts">
import MaCrud from '@cps/ma-crud/index.vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { ListColumns, ListCrud } from './data'
import type { UserInfoType } from '@/types/users'

const props = defineProps<{ userInfo?: UserInfoType }>()

const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({ ...ListCrud })

const columns = reactive<BasicColumn[]>([...ListColumns])
crud.requestParams = {
  user_id: props.userInfo?.id,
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

<style scoped>

</style>
