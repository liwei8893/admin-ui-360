<script setup lang="ts">
import type { UserCommTimeLineItem } from '@/api/crm/crmUserCommTimeline.ts'
import { dateUtil, formatToDateTime } from '@/utils'

const planList = ref<UserCommTimeLineItem[]>([])

const { onSuccess } = useRequest(() => useApi.crm.crmUserCommTimeline.getList({ comm_time: [
  formatToDateTime(dateUtil().startOf('day')),
  formatToDateTime(dateUtil().endOf('day')),
] }))
onSuccess(({ data }) => {
  planList.value = data.data
})

const router = useRouter()
function handleView(item: UserCommTimeLineItem) {
  router.push({ path: '/crm/user', query: { mobile: item.user.mobile } })
}
</script>

<template>
  <div class="rounded bg-white">
    <div class="flex items-center justify-between border-b px-8 py-4">
      <span class="text-lg font-bold">今日待跟进</span>
      <div />
    </div>
    <div class="min-h-300px p-4">
      <div v-if="!planList.length">
        <span class="text-gray">今日暂无跟进计划</span>
      </div>
      <a-list v-else :virtual-list-props="{ height: 560 }" :data="planList">
        <template #item="{ item }">
          <a-list-item :key="item.id">
            <a-list-item-meta :title="item.content">
              <template #description>
                <div class="flex space-x-4">
                  <div class="space-x-1">
                    <span>用户名称:</span>
                    <span>{{ item.user.user_name }}</span>
                  </div>
                  <div class="space-x-1">
                    <span>手机号:</span>
                    <span>{{ item.user.mobile }}</span>
                  </div>
                  <div v-if="item.user?.admin?.nickname" class="space-x-1">
                    <span>课程顾问:</span>
                    <span>{{ item.user.admin.nickname }}</span>
                  </div>
                </div>
              </template>
            </a-list-item-meta>
            <template #actions>
              <a-link @click="handleView(item)">
                详情
              </a-link>
            </template>
          </a-list-item>
        </template>
      </a-list>
    </div>
  </div>
</template>

<style scoped>

</style>
