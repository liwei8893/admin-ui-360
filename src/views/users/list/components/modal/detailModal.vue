<script lang="ts" setup>
import type { Ref } from 'vue'
import type { UserInfoType } from '@/types/users'
import { BasicDrawer, useDrawerInner } from '@/components/drawer'
import { isMobile } from '@/utils'
import { auth } from '@/utils/common'
import ReportRecord from '@/views/users/list/components/ReportRecord/index.vue'
import CourseRecord from '../courseRecord/index.vue'
import ExamRecord from '../examRecord/index.vue'
import OrderRecord from '../orderRecord/index.vue'
import QuestionRecord from '../questionRecord/index.vue'
import UserDownloadFileLog from '../userDownloadFileLog/index.vue'
import UserRemark from '../userRemark/index.vue'

const emit = defineEmits(['success', 'register'])
const userInfo: Ref<UserInfoType | undefined> = ref<UserInfoType>()

const key = ref(0)
const [registerDrawer, { setDrawerProps, closeDrawer }] = useDrawerInner((data) => {
  setDrawerProps({ width: isMobile ? '100%' : '80%' })
  userInfo.value = { ...data?.record }
  key.value++
})

async function handleSubmit() {
  closeDrawer()
  emit('success')
}
</script>

<script lang="ts">
export default { name: 'DetailModal' }
</script>

<template>
  <BasicDrawer v-bind="$attrs" title="学员详情" @register="registerDrawer" @ok="handleSubmit">
    <template #header>
      <div class="flex items-center space-x-4">
        <a-avatar><img alt="avatar" :src="userInfo?.avatar"></a-avatar>
        <span>姓名：{{ userInfo?.user_name }}</span>
        <span>编号：{{ userInfo?.old_platform }}</span>
        <span>手机号：{{ userInfo?.mobile }}</span>
        <span>备注：{{ userInfo?.remark }}</span>
      </div>
    </template>
    <a-tabs v-if="userInfo?.id" :key="key" default-active-key="1" type="card-gutter" lazy-load>
      <a-tab-pane key="1" title="订单记录">
        <OrderRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane v-if="auth('users:userDownloadFileLog:index')" key="2" title="优库下载记录">
        <UserDownloadFileLog :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="3" title="听课记录">
        <CourseRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="4" title="优课做题记录">
        <QuestionRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="5" title="红番茄做题记录">
        <ExamRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane v-if="auth('users:userRemark:index')" key="6" title="学员备注">
        <UserRemark v-if="userInfo?.id" :key="userInfo.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="7" title="评测报告">
        <ReportRecord v-if="userInfo?.id" :key="userInfo.id" :user-info="userInfo" />
      </a-tab-pane>
    </a-tabs>
  </BasicDrawer>
</template>

<style scoped></style>
