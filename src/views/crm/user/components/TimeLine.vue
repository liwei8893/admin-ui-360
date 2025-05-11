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
    <a-timeline label-position="relative" class="mr-20px mt-15px">
      <a-timeline-item v-for="item in list" :key="item.id" :label="item.created_at">
        <div class="mb-12px">
          <b>{{ item.event }}</b>
          <div class="text-12px text-#999 block">
            {{ item.event_detail }}
          </div>
        </div>

      </a-timeline-item>
       <a-timeline-item v-for="item in list" :key="item.id" :label="item.created_at">
        <div class="mb-12px">
          <b>{{ item.event }}</b>
          <div class="text-12px text-#999 block">
            {{ item.event_detail }}
          </div>
        </div>
        
      </a-timeline-item>
    </a-timeline>
  </a-spin>
</template>

<style scoped>
 .block
 {
  background: #F8F8F8;
  min-height: 40px;
  display: flex;
  margin-top:5px;
  padding:0px 10px;
  align-items: center;
 }
</style>
