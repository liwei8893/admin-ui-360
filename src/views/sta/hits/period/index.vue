<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { PeriodColumns, PeriodCrud } from '@/views/sta/hits/period/data'

defineOptions({ name: 'sta:hits:period' })
const crudRef = ref()

const crud = reactive<BasicCrud>({ ...PeriodCrud })
const columns = reactive<BasicColumn[]>([...PeriodColumns])
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<style scoped>

</style>
