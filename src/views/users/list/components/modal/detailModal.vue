<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" title="学员详情" @ok="handleSubmit">
    <template #header>
      <div class="flex items-center space-x-4">
        <a-avatar><img alt="avatar" :src="userInfo.avatar" /></a-avatar>
        <span>姓名：{{ userInfo.user_name }}</span>
        <span>手机号：{{ userInfo.mobile }}</span>
        <span>备注：{{ userInfo.remark }}</span>
      </div>
    </template>
    <a-tabs default-active-key="1" type="card-gutter" lazy-load v-if="getVisible">
      <a-tab-pane key="1" title="订单记录">
        <OrderRecord :user-info="userInfo" :key="userInfo.id" />
      </a-tab-pane>
      <a-tab-pane key="2" title="听课记录">
        <CourseRecord :user-info="userInfo" :key="userInfo.id" />
      </a-tab-pane>
      <a-tab-pane key="3" title="做题记录">
        <QuestionRecord :user-info="userInfo" :key="userInfo.id" />
      </a-tab-pane>
    </a-tabs>
  </BasicDrawer>
</template>

<script lang="ts">
export default {
  name: 'detailModal',
}
</script>

<script lang="ts" setup>
import { BasicDrawer, useDrawerInner } from '@/components/drawer'
import { ref } from 'vue'
import OrderRecord from '../orderRecord/index.vue'
import CourseRecord from '../courseRecord/index.vue'
import QuestionRecord from '../questionRecord/index.vue'
import { isMobile } from '@/utils'

const userInfo = ref({})
const emit = defineEmits(['success', 'register'])
const [registerDrawer, { setDrawerProps, closeDrawer, getVisible }] = useDrawerInner(async data => {
  setDrawerProps({ width: isMobile ? '100%' : '80%' })
  userInfo.value = { ...data?.record }
})

async function handleSubmit() {
  try {
    closeDrawer()
    emit('success')
  } finally {
  }
}
</script>

<style scoped></style>
