<script setup lang="ts">
import type { CrmStudyRecordItem } from '@/api/crm/crmStudyRecord.ts'
import type { UserInfoType } from '@/types/users.ts'
import { groupBy } from 'lodash-es'
import TitleInfo from '@/views/crm/user/components/BasicInfo/TitleInfo.vue'

const expand = ref(false)

const userInfo = inject<Ref<UserInfoType>>('userInfo')

const columns = reactive([
  { title: '课次名称', dataIndex: 'lesson_name', width: 180 },
  { title: '直播时长', dataIndex: 'live_duration', width: 100 },
  { title: '互动次数', dataIndex: 'interaction_count', width: 100 },
])

const result = ref<CrmStudyRecordItem[]>([])
const tableData = computed(() => {
  // 不展开的时候,列表每个分组显示前3项
  if (!expand.value) {
    const tmpData: Record<string, CrmStudyRecordItem[]> = {}
    const groupByData = groupBy(result.value, 'course_name')
    Object.keys(groupByData).forEach((key) => {
      // 每个分组都显示前3项
      tmpData[key] = groupByData[key].slice(0, 3)
    })
    return tmpData
  }
  return groupBy(result.value, 'course_name')
})
const { onSuccess } = useRequest(() => useApi.crm.crmStudyRecord.list({
  user_id: userInfo!.value.id,
  orderBy: ['enter_class_time'],
  orderType: ['desc'],
}))
onSuccess(({ data }) => {
  result.value = data.data ?? []
})
</script>

<template>
  <div>
    <TitleInfo v-model="expand" title="学习信息" />
    <div class="mt-4">
      <div v-for="(item, index) in tableData" :key="index">
        <div class="mt-2 px-2 pb-1">
          <span class="font-bold">{{ index }}</span>
        </div>
        <a-table
          :columns="columns"
          :data="item"
          :bordered="{ wrapper: true, cell: true }"
          :pagination="false"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
