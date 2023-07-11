<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { ListColumns, ListCrud } from './data'

const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({ ...ListCrud })

const columns = reactive<BasicColumn[]>([...ListColumns])
</script>

<script lang="tsx">
export default { name: 'users:userRemark' }
</script>
