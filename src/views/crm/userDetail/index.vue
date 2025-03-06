<script setup lang="ts">
import type { UserWithDetail } from '@/api/crm/typing.ts'
import { useApi } from '@/api'
import { useTagStore } from '@/store'
import { closeTag } from '@/utils/common.ts'
import BasicInfo from '@/views/crm/userDetail/components/BasicInfo.vue'
import { Modal } from '@arco-design/web-vue'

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
  Modal.info({
    title: '提示',
    content: '是否保存客户基本信息?',
    simple: false,
    okText: '保存并关闭',
    cancelText: '关闭',
    hideCancel: false,
    onBeforeOk: async (done) => {
      await basicInfoRef.value?.handleSubmit()
      done(true)
      handleClose()
    },
    onBeforeCancel: () => {
      handleClose()
      return true
    },
  })
}
function handleSaveBasicInfo() {
  basicInfoRef.value?.handleSubmit()
}
</script>

<template>
  <a-page-header
    class="h-full bg-[var(--color-bg-2)]"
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
      <a-tabs default-active-key="1" lazy-load type="card-gutter" class="mt-1 h-full">
        <a-tab-pane key="1" title="订单">
          订单
        </a-tab-pane>
        <a-tab-pane key="2" title="地址信息">
          地址信息
        </a-tab-pane>
        <a-tab-pane key="3" title="沟通记录">
          沟通记录
        </a-tab-pane>
      </a-tabs>
    </div>
  </a-page-header>
</template>

<style scoped>
:deep(.arco-page-header-content) {
  height: calc(100% - 20px);
  padding: 20px;
}
:deep(.arco-tabs-content) {
  padding: 0;
  height: calc(100% - 36px);
}
</style>
