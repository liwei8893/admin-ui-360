<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { ListColumns, ListCrud } from '@/views/order/summary/detail/data'

const crudRef = ref()

const crud = reactive<BasicCrud>({ ...ListCrud })
const columns = reactive<BasicColumn[]>([...ListColumns])
</script>

<script lang="tsx">
export default { name: 'order:summary:detail' }
</script>

<style scoped>

</style>
