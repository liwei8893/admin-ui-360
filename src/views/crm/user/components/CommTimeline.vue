<script setup lang="ts">
import type { UserCommTimeLineItem } from '@/api/crm/crmUserCommTimeline.ts'
import type { UserInfoType } from '@/types/users.ts'
import { useApi } from '@/api'
import { dateUtil } from '@/utils'

const { userInfo } = defineProps<{ userInfo: UserInfoType }>()
const timeline = ref<UserCommTimeLineItem[]>([])
const { onSuccess } = useRequest(() => useApi.crm.crmUserCommTimeline.getList({ user_id: userInfo.id }))
onSuccess(({ data }) => {
  timeline.value = data.data
})

// 计算current,定位到当天时间线或者下一条时间线
const current = computed(() => {
  const index = timeline.value.findIndex(tl => dateUtil().isBefore(dateUtil(tl.comm_time)))
  return index !== -1 ? index + 1 : 0
})
</script>

<template>
  <div class="h-80px w-full">
    <a-steps type="arrow" :current="current">
      <a-step
        v-for="(tl) in timeline"
        :key="tl.id"
        :description="tl.comm_time"
      >
        <icon-phone />
        {{ tl.content }}
      </a-step>
    </a-steps>
  </div>
</template>

<style scoped>

</style>
