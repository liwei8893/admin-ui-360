<script setup lang="ts">
import type { FollowUpNumByDate } from '@/api/crm/sta.ts'
import { dateUtil, formatToDateTime } from '@/utils'

const curDate = ref(new Date())
const weeks = ['一', '二', '三', '四', '五', '六', '日']
// 今天的年月日
const realDate = {
  year: new Date().getFullYear(),
  month: new Date().getMonth() + 1,
  date: new Date().getDate(),
}

// 实时计算当前页面显示的年份
const nowYear = computed(() => {
  return curDate.value.getFullYear()
})
// 实时计算当前页面显示的月份
const nowMonth = computed(() => {
  return curDate.value.getMonth() + 1
})

// 本月的总天数
const days = computed(() => {
  return new Date(curDate.value.getFullYear(), curDate.value.getMonth() + 1, 0).getDate()
})
// 本月1号是周几
const firstDateDay = computed(() => {
  return new Date(curDate.value.getFullYear(), curDate.value.getMonth(), 0).getDay()
})

function toPrevMonth() {
  curDate.value = new Date(curDate.value.getFullYear(), curDate.value.getMonth() - 1, 1)
}
function toNextMonth() {
  curDate.value = new Date(curDate.value.getFullYear(), curDate.value.getMonth() + 1, 1)
}
// 回到今天
function toToday() {
  curDate.value = new Date()
}

const dateList = ref<FollowUpNumByDate[]>([])
const { onSuccess, send } = useRequest(
  () => useApi.crm.sta.getFollowUpNumByDate({ startDate: formatToDateTime(dateUtil(curDate.value).startOf('month')), endDate: formatToDateTime(dateUtil(curDate.value).endOf('month')) }),
  { immediate: false },
)
onSuccess(({ data: res }) => {
  dateList.value = res.data
})
function findCurData(day: number) {
  return dateList.value.find((item) => {
    const dateItem = new Date(item.date)
    return dateItem.getDate() === day && dateItem.getMonth() === curDate.value.getMonth()
  })
}
watchEffect(() => {
  if (curDate.value) {
    console.log(curDate.value)
    send()
  }
})
</script>

<template>
  <div class="flex flex-col overflow-hidden rounded bg-white p-2">
    <header class="flex items-center border-b p-4 space-x-4">
      <a-button @click="toPrevMonth">
        <template #icon>
          <icon-left />
        </template>
      </a-button>
      <div class="text-xl font-bold">
        {{ nowYear }}年{{ nowMonth }}月
      </div>
      <a-button @click="toNextMonth">
        <template #icon>
          <icon-right />
        </template>
      </a-button>
      <a-button @click="toToday">
        今天
      </a-button>
    </header>
    <div class="my-4 flex">
      <div v-for="item in weeks" :key="item" class="w-1/7 flex justify-center">
        {{ `周${item}` }}
      </div>
    </div>
    <div class="flex flex-wrap">
      <div v-for="item in firstDateDay" :key="item" class="h-80px w-1/7 flex justify-center" />
      <div
        v-for="item in days" :key="item" class="h-80px w-1/7 flex flex-col items-center"
        :class="{ 'text-blue-600 font-bold': realDate.year === nowYear && realDate.month === nowMonth && realDate.date === item }"
      >
        <span>{{ item }}</span>
        <div v-if="findCurData(item)?.count" class="mt-1 w-full flex-center bg-gray-100 text-xs">
          待跟进 <span class="font-bold">{{ findCurData(item)?.count }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
