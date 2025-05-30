<script setup lang="ts">
import type { UserInfoType } from '@/types/users.ts'
import TitleInfo from '@/views/crm/user/components/BasicInfo/TitleInfo.vue'

const expand = ref(false)

const userInfo = inject<Ref<UserInfoType>>('userInfo')

const columns = reactive([
  { title: '课次名称', dataIndex: 'lesson_name', width: 180 },
  { title: '直播时长', dataIndex: 'live_duration', width: 100 },
  { title: '互动次数', dataIndex: 'interaction_count', width: 100 },
])

const { data } = usePagination((page, pageSize) => useApi.crm.crmStudyRecord.getList({
  page,
  pageSize,
  user_id: userInfo!.value.id,
  orderBy: ['enter_class_time'],
  orderType: ['desc'],
}), {
  initialData: {
    items: [],
    data: {
      pageInfo: {
        total: 0,
      },
    },
  },
  total: response => response.data.pageInfo.total,
  data: response => response.data.items,
  initialPage: 1,
  initialPageSize: 3,
})
</script>

<template>
  <div>
    <TitleInfo v-model="expand" title="学习信息" />
    <div v-if="expand" class="mt-4">
      <a-table
        :columns="columns"
        :data="data"
        :bordered="{ wrapper: true, cell: true }"
        :pagination="false"
      />
    </div>
  </div>
</template>

<style scoped>

</style>
