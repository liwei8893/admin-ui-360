<script setup lang="ts">
import type { UserWithDetail } from '@/api/crm/typing.ts'
import type { UserRemarkModel } from '@/api/users/remark.ts'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import RemarkEdit from '@/views/crm/user/components/RemarkEdit.vue'

const { userInfo } = defineProps<{
  userInfo: UserWithDetail
}>()

const container = useTemplateRef<HTMLDivElement>('container')
const containerHeight = computed(() => {
  if (!container.value) {
    return 0
  }
  return container.value.clientHeight - 30
})
const dictStore = useDictStore()
const bottom = ref(false)
const page = ref(0)
const pageInfo = ref({
  currentPage: 0,
  total: 0,
  totalPage: 1,
})

const tableData = ref<UserRemarkModel[]>([])
async function getList() {
  if (pageInfo.value.totalPage <= page.value) {
    bottom.value = true
    return
  }
  page.value++
  const { data } = await useApi.users.remark.getList({ user_id: userInfo.id, withAdminUser: true, page: page.value, pageSize: 8, orderBy: ['created_at'], orderType: ['desc'] })
  tableData.value = [...tableData.value, ...data.items]
  pageInfo.value = data.pageInfo
  if (data.pageInfo.total === 0) {
    bottom.value = true
  }
}

const record = ref<UserRemarkModel>()
const detailVisible = ref(false)
function showDetail(value: UserRemarkModel) {
  record.value = value
  detailVisible.value = true
}

const editRef = useTemplateRef('editRef')
function handleEdit(data?: UserRemarkModel) {
  editRef.value?.openModal({
    ...data,
    user_id: userInfo.id,
  })
}

function handleReset() {
  page.value = 0
  tableData.value = []
  getList()
}
</script>

<template>
  <div ref="container">
    <div class="flex justify-end pb-2 pr-4">
      <a-button size="small" type="primary" @click="handleEdit()">
        添加备注
      </a-button>
    </div>
    <a-list :max-height="containerHeight" :scrollbar="true" @reach-bottom="getList">
      <template #header>
        <div class="flex items-center text-sm space-x-2">
          <div class="w-120px">
            创建时间
          </div>
          <div class="w-120px flex-center">
            创建人
          </div>
          <!-- <div class="w-80px flex-center">
            备注类型
          </div> -->
          <div class="w-100px flex-center">
            售后类型
          </div>
          <!-- <div class="w-80px">
            售后状态
          </div> -->
          <div class="w-160px">
            备注
          </div>
        </div>
      </template>
      <template #scroll-loading>
        <div v-if="bottom">
          没有更多数据
        </div>
        <a-spin v-else />
      </template>
      <a-list-item v-for="item of tableData" :key="item.id">
        <div class="flex items-center space-x-2">
          <div class="w-160px">
            {{ item.created_at }}
          </div>
          <div class="w-120px flex-center">
            {{ item.admin_user.nickname }}
          </div>
          <div class="w-80px flex-center">
            <A-Tag :color="item.type === 1 ? 'arcoblue' : 'red'" bordered>
              {{ item.type === 1 ? '常规' : '售后' }}
            </A-Tag>
          </div>
          <div class="w-160px flex-center">
            {{ item.after_sale_type ? dictStore.getDict?.AfterSaleType?.getItem(item.after_sale_type)?.title : '' }}
          </div>
          <!-- <div class="w-80px">
            <A-Tag v-if="item.type === 2" :color="item.has_completed === 1 ? 'arcoblue' : 'red'" bordered>
              {{ item.has_completed === 1 ? '已完成' : '未完成' }}
            </A-Tag>
          </div> -->
          <div class="max-h-100px w-160px">
            <div v-html="item.remark" />
          </div>
        </div>
        <template #actions>
          <a-space>
            <a-link @click="showDetail(item)">
              <icon-eye />详情
            </a-link>
            <a-link @click="handleEdit(item)">
              <icon-edit />编辑
            </a-link>
          </a-space>
        </template>
      </a-list-item>
    </a-list>
    <a-drawer v-model:visible="detailVisible" width="1000px" :footer="false">
      <template #title>
        消息详情
      </template>
      <a-typography>
        <a-typography-paragraph class="text-right" style="font-size: 13px; color: var(--color-text-3)">
          <a-space size="large">
            <span>创建时间：{{ record?.created_at }}</span>
          </a-space>
        </a-typography-paragraph>
        <a-typography-paragraph>
          <div v-html="record?.remark" />
        </a-typography-paragraph>
      </a-typography>
    </a-drawer>
    <RemarkEdit ref="editRef" @submit="handleReset" />
  </div>
</template>

<style scoped>

</style>
