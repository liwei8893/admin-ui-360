<script setup lang="ts">
import type { UserWithDetail } from '@/api/crm/typing.ts'
import { useApi } from '@/api'
import { useTagStore } from '@/store'
import { closeTag } from '@/utils/common.ts'
import BasicInfo from '@/views/crm/userDetail/components/BasicInfo.vue'

const route = useRoute()
const id = computed(() => route.params.id)
const tagStore = useTagStore()
const userInfo = ref<UserWithDetail>()
const basicInfoRef = useTemplateRef('basicInfoRef')

async function getUserInfo() {
  const { data } = await useApi.crm.user.detail(id.value)
  userInfo.value = data
  tagStore.updateTagTitle(`/crm/user/detail/${id.value}`, data.user_name)
}
onMounted(() => {
  getUserInfo()
})
function handleClose() {
  const list = [...tagStore.tags]
  list.forEach((tag) => {
    if (tag.affix || route.path === tag.path)
      closeTag(tag)
  })
}

function handleBack() {
  handleClose()
}
function handleSaveBasicInfo() {
  basicInfoRef.value?.handleSubmit()
}
</script>

<template>
  <a-page-header
    class="bg-[var(--color-bg-2)]"
    :title="userInfo?.user_name || ''"
    :subtitle="`客户基本信息 ${userInfo?.mobile ? `学习账号:${userInfo.mobile}` : ''}`"
    @back="handleBack"
  >
    <template #extra>
      <a-space>
        <a-button type="primary" @click="handleSaveBasicInfo">
          保存
        </a-button>
      </a-space>
    </template>
    <div class="h-full flex flex-col space-y-2">
      <div class="flex-1">
        <BasicInfo v-if="userInfo" ref="basicInfoRef" :user-info="userInfo" />
      </div>
      <a-tabs default-active-key="1" lazy-load type="card-gutter" class="mt-1 min-h-200px">
        <a-tab-pane key="1" title="订单" class="min-h-200px">
          订单
        </a-tab-pane>
        <a-tab-pane key="2" title="地址信息" class="min-h-200px">
          地址信息
        </a-tab-pane>
        <a-tab-pane key="3" title="沟通记录" class="min-h-200px">
          沟通记录
        </a-tab-pane>
      </a-tabs>
    </div>
  </a-page-header>
</template>

<style scoped>
:deep(.arco-page-header-content) {
  padding: 20px;
}
:deep(.arco-tabs-content) {
  padding: 0;
}
</style>
