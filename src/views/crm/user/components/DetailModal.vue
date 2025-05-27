<script lang="ts" setup>
import type { UserInfoType } from '@/types/users.ts'
import { isMobile } from '@/utils'
import BasicInfo from '@/views/crm/user/components/BasicInfo.vue'
import BiuniQue from '@/views/crm/user/components/BiuniQue/index.vue'
import CommTimeline from '@/views/crm/user/components/CommTimeline.vue'
import Follow from '@/views/crm/user/components/Follow/Follow.vue'
import CrmUserShopOrder from '@/views/crm/user/components/ShopOrder/index.vue'
import TimeLine from '@/views/crm/user/components/TimeLine.vue'
import UserAddress from '@/views/crm/user/components/UserAddress/index.vue'
import YKOrderRecord from '@/views/crm/user/components/YKOrderRecord/index.vue'
import CourseRecord from '@/views/users/list/components/courseRecord/index.vue'
import ExamRecord from '@/views/users/list/components/examRecord/index.vue'
import QuestionRecord from '@/views/users/list/components/questionRecord/index.vue'

const emit = defineEmits(['success', 'register'])
const userInfo = ref<UserInfoType>()
provide('userInfo', userInfo)
const showModal = ref(false)
const modalWidth = computed(() => isMobile ? '100%' : '80%')
const contentHeight = computed(() => {
  // 获取当前屏幕的高度
  const screenHeight = window.innerHeight
  return screenHeight - 210
})
const tabHeight = computed(() => `${contentHeight.value}px`)
provide('crmUserDetailModalHeight', contentHeight)

const key = ref('1')

async function handleSubmit() {
  showModal.value = false
  emit('success')
}

const followRef = useTemplateRef('followRef')
const callLoading = ref(false)
async function handleCall() {
  const mobile = userInfo.value?.mobile
  if (!mobile) {
    return
  }
  key.value = '2'
  await nextTick()
  if (!followRef.value) {
    return
  }
  try {
    callLoading.value = true
    await followRef.value.call(mobile)
  }
  finally {
    callLoading.value = false
  }
}

function open(info: UserInfoType) {
  userInfo.value = info
  showModal.value = true
}
function handleClose() {
  key.value = '1'
  userInfo.value = undefined
}
defineExpose({
  open,
})
</script>

<template>
  <a-drawer
    v-model:visible="showModal"
    :width="modalWidth"
    v-bind="$attrs"
    title="学员详情"
    :footer="false"
    @ok="handleSubmit"
    @close="handleClose"
  >
    <template #header>
      <div class="w-full flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <a-tag color="#55acee">
            <template #icon>
              <icon-star />
            </template>
            VIP-2
          </a-tag>
          <a-avatar :image-url="userInfo?.avatar" />
          <div class="flex-center">
            <span>姓名：</span>
            <span class="text-#666">{{ userInfo?.user_name }}</span>
          </div>
          <div class="flex-center">
            <span>手机号：</span>
            <span class="text-#666">{{ userInfo?.mobile }} </span>
            <icon-phone class="icon-phone" @click="handleCall" />
          </div>
          <div class="flex-center">
            <span>备注：</span>
            <span class="text-#666">{{ userInfo?.remark }}</span>
          </div>
        </div>
        <div />
      </div>
    </template>
    <CommTimeline v-if="userInfo" :key="userInfo?.id" :user-info="userInfo" />
    <a-tabs
      v-if="userInfo?.id"
      :key="key"
      v-model:active-key="key"
      type="card-gutter"
      lazy-load
    >
      <a-tab-pane key="1" title="基本信息" :style="{ height: tabHeight }">
        <a-row :gutter="[24, 24]">
          <a-col :span="12" class="overflow-y-scroll" style="border-right:5px solid #eee;" :style="{ height: tabHeight }">
            <BasicInfo :key="userInfo.id" v-model:user-info="userInfo" />
          </a-col>
          <a-col :span="12" class="overflow-y-scroll" :style="{ height: tabHeight }">
            <TimeLine :key="userInfo.id" :user-info="userInfo" />
          </a-col>
        </a-row>
      </a-tab-pane>
      <a-tab-pane key="2" title="跟进记录" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <Follow ref="followRef" />
      </a-tab-pane>
      <a-tab-pane key="3" title="地址信息" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <UserAddress :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="4" title="订单记录" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <CrmUserShopOrder v-if="userInfo" :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="5" title="优课订单记录" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <YKOrderRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="6" title="优课听课记录" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <CourseRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="7" title="优课做题记录" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <QuestionRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="8" title="红番茄做题记录" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <ExamRecord :key="userInfo?.id" :user-info="userInfo" />
      </a-tab-pane>
      <a-tab-pane key="9" title="一对一" :style="{ height: tabHeight }" class="!overflow-y-scroll">
        <BiuniQue v-if="userInfo?.id" :key="userInfo.id" :user-info="userInfo" />
      </a-tab-pane>
      <!-- <a-tab-pane key="9" title="评测报告">
        <ReportRecord v-if="userInfo?.id" :key="userInfo.id" :user-info="userInfo" />
      </a-tab-pane> -->
    </a-tabs>
  </a-drawer>
</template>

<style scoped>
.icon-phone {
  color: #666;
  cursor: pointer;
  font-size: 25px;
  margin-left: 5px;
  animation: shake 1s infinite;
}
@keyframes shake {
  0% {
    transform: translateY(0) rotate(0deg);
  }
  25% {
    transform: translateY(0px) rotate(-30deg);
  }
  40% {
    transform: translateY(0px) rotate(20deg);
  }
  55% {
    transform: translateY(-0px) rotate(-10deg);
  }
  70% {
    transform: translateY(0) rotate(0deg);
  }
  100% {
    transform: translateY(0) rotate(5deg);
  }
}
</style>
