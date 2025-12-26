<script setup lang="ts">
import type { UserTimeLineItem } from '@/api/crm/crmUserTimeline.ts'
import type { UserInfoType } from '@/types/users.ts'
import { useApi } from '@/api'

const { userInfo } = defineProps<{
  userInfo: UserInfoType
}>()
const userId = computed(() => userInfo?.id)
const list = ref<UserTimeLineItem[]>()
const loading = ref(false)
async function getUserTimeLine(userId: number) {
  loading.value = true
  const { data } = await useApi.crm.userTimeLine.getList({
    user_id: userId,
    withAdmin: true,
  }).finally(() => loading.value = false)
  list.value = data
}
watchEffect(async () => {
  if (userId.value) {
    await getUserTimeLine(userId.value)
  }
})
</script>

<template>
  <a-spin :loading="loading" class="w-full">
    <div class="flex items-center px-[10px]">
      <div class="mr-[10px] h-[13px] w-[5px] bg-blue-500" />
      <div class="flex">
        <div><b>入校轨迹</b></div>
      </div>
    </div>
    <a-timeline label-position="relative" class="mr-[20px] mt-[15px]">
      <a-timeline-item v-for="item in list" :key="item.id" :label="item.created_at">
        <div class="mb-[12px]">
          <b>{{ item.event }}</b>
          <div class="mt-[5px] min-h-[40px] flex items-center bg-[#f8f8f8] px-[10px] text-[12px] text-[#999]">
            {{ item.event_detail }}
          </div>
        </div>
      </a-timeline-item>
    </a-timeline>
  </a-spin>
</template>

<style scoped>

</style>
