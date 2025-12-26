<script setup lang="ts">
import { dateUtil, formatToDateTime } from '@/utils'

const dateType = ref('1')
const dateRange = computed(() => {
  if (dateType.value === '1') {
    return { startDate: formatToDateTime(dateUtil().startOf('day')), endDate: formatToDateTime(dateUtil().endOf('day')) }
  }
  else if (dateType.value === '2') {
    // 获取本周的起止时间
    return { startDate: formatToDateTime(dateUtil().startOf('week')), endDate: formatToDateTime(dateUtil().endOf('week')) }
  }
  else if (dateType.value === '3') {
    // 获取本月的起止时间
    return { startDate: formatToDateTime(dateUtil().startOf('month')), endDate: formatToDateTime(dateUtil().endOf('month')) }
  }
  return { startDate: formatToDateTime(dateUtil().startOf('day')), endDate: formatToDateTime(dateUtil().endOf('day')) }
})
const dateTypeOptions = ref([
  { label: '今日', value: '1' },
  { label: '本周', value: '2' },
  { label: '本月', value: '3' },
])

const data = ref([
  { label: '新增客户(个)', value: 0 },
  { label: '客户总数(个)', value: 0 },
  { label: '待跟进(个)', value: 0 },
  { label: '续费数(个)', value: 0 },
  { label: '订单金额(元)', value: 0 },
])
const { onSuccess, send } = useRequest(() => useApi.crm.sta.getBriefingBoard(dateRange.value))
onSuccess(({ data: res }) => {
  data.value = [
    { label: '新增客户(个)', value: res.data.newCustomerNum },
    { label: '客户总数(个)', value: res.data.totalCustomerNum },
    { label: '待跟进(个)', value: res.data.followUpNum },
    { label: '续费数(个)', value: res.data.renewalNum },
    { label: '订单金额(元)', value: Number(res.data.orderAmount) },
  ]
})
</script>

<template>
  <div class="rounded bg-white">
    <div class="flex items-center justify-between border-b px-8 py-4">
      <span class="text-lg font-bold">简报看板</span>
      <div>
        <a-radio-group v-model="dateType" type="button" @change="send()">
          <a-radio v-for="item in dateTypeOptions" :key="item.value" :value="item.value">
            {{ item.label }}
          </a-radio>
        </a-radio-group>
      </div>
    </div>
    <div class="flex py-8 divide-x">
      <div v-for="(item, idx) in data" :key="idx" class="flex items-center px-8">
        <div class="h-[32px] w-[32px] rounded-lg bg-[rgba(247,113,108,0.1)]" />
        <div class="ml-4 flex flex-col">
          <a-statistic :value="item.value" animation />
          <span class="text-xs text-gray">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
