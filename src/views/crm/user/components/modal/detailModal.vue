<script lang="ts" setup>
import type { UserInfoType } from "@/types/users";
import type { Ref } from "vue";
import { BasicDrawer, useDrawerInner } from "@/components/drawer";
import { isMobile } from "@/utils";
import { auth } from "@/utils/common";
import Remark from "@/views/crm/userDetail/components/Remark.vue";
import ReportRecord from "@/views/users/list/components/ReportRecord/index.vue";
import BasicInfo from "@/views/crm/userDetail/components/BasicInfoNew.vue";
import Follow from "@/views/crm/userDetail/components/Follow.vue";
const emit = defineEmits(["success", "register"]);
const userInfo: Ref<UserInfoType | undefined> = ref<UserInfoType>();

const key = ref("1");
const [registerDrawer, { setDrawerProps, closeDrawer }] = useDrawerInner(
  (data) => {
    setDrawerProps({ width: isMobile ? "100%" : "80%" });
    userInfo.value = { ...data?.record };
  }
);

const current = ref<number>(1);
async function handleSubmit() {
  closeDrawer();
  emit("success");
}
const stepStyle = {
  // marginBottom: "60px",
};
const items = reactive<any[]>([
  {
    description: "2024-05-10 10:30",
    title: "第一次沟通",
  },
  {
    description: "2024-05-10 10:30",
    title: "第二次沟通",
  },
  {
    description: "2024-05-10 10:30",
    title: "第三次沟通",
  },
  {
    description: "2024-05-10 10:30",
    title: "第四次沟通",
  },
]);

 

</script>

<script lang="ts">
export default { name: "DetailModal" };
</script>

<template>
  <BasicDrawer
    v-bind="$attrs"
    title="学员详情"
    :footer="false"
    @register="registerDrawer"
    @ok="handleSubmit"
  >
    <template #header>
      <div style="width: 100%">
        <div class="flex items-center space-x-4">
          <a-tag color="#55acee">
            <template #icon>
              <icon-star />
            </template>
            VIP-2
          </a-tag>
          <a-avatar><img alt="avatar" :src="userInfo?.avatar" /></a-avatar>
          <span>姓名：</span>
          <span class="value">{{ userInfo?.user_name }}</span>
          <!-- <span>编号：{{ userInfo?.old_platform }}</span> -->
          <span>手机号：</span
          ><span class="value">{{ userInfo?.mobile }} </span>
          <icon-phone class="icon-phone" @click="key = '2'" />
          &nbsp; &nbsp;
          <span>备注：</span><span class="value">{{ userInfo?.remark }}</span>

          <div class="flex-right">
            <a-button size="small" type="primary">
              <template #icon>
                <icon-share-internal />
              </template>
              转移</a-button
            >
          </div>
        </div>
      </div>
    </template>
    <div style="width: 100%; height: 80px">
      <a-steps type="arrow" :current="3">
        <a-step
          :key="k"
          v-for="(item, k) in items"
          :description="item.description"
        >
          <icon-phone />
          {{ item.title }}
        </a-step>
      </a-steps>
    </div>
    <a-tabs
      v-model:active-key="key"
      v-if="userInfo?.id"
      :key="key"
      type="card-gutter"
      lazy-load
    >
      <a-tab-pane key="1" title="基本信息">
        <a-row :gutter="[24, 24]">
          <a-col :span="17">
            <BasicInfo ref="basicInfoRef" :user-info="userInfo" />
          </a-col>
          <a-col :span="7" class="timeline">
            <a-timeline :mode="mode" labelPosition="relative">
              <a-timeline-item label="2012-08-07">
                <a-row
                  :style="{ display: 'inline-flex', alignItems: 'center' }"
                >
                  <div :style="{ marginBottom: '12px' }">
                    <b>admin</b>
                    <div :style="{ fontSize: '12px', color: '#999' }">
                      主管【李总】分配
                    </div>
                  </div>
                </a-row>
              </a-timeline-item>
              <a-timeline-item label="2012-07-05">
                <a-row
                  :style="{ display: 'inline-flex', alignItems: 'center' }"
                >
                  <div :style="{ marginBottom: '12px' }">
                    <b>admin（首次电话联系）</b>
                    <div :style="{ fontSize: '12px', color: '#999' }">
                      客户说孩子自律性低121客户说孩子自律性低121
                    </div>
                  </div>
                </a-row>
              </a-timeline-item>
              <a-timeline-item label="2012-07-05">
                <a-row
                  :style="{ display: 'inline-flex', alignItems: 'center' }"
                >
                  <div :style="{ marginBottom: '12px' }">
                    <b>张三（首次下单）</b>
                    <div :style="{ fontSize: '12px', color: '#999' }">
                      客户在9点30分购买了7年级语文
                    </div>
                  </div>
                </a-row>
              </a-timeline-item>
            </a-timeline>
          </a-col>
        </a-row>

        <!-- <OrderRecord :key="userInfo?.id" :user-info="userInfo" /> -->
      </a-tab-pane>
      <a-tab-pane key="2" title="跟进记录">
        <Follow></Follow>
        <!-- <OrderRecord :key="userInfo?.id" :user-info="userInfo" /> -->
      </a-tab-pane>
      <a-tab-pane key="3" title="订单记录">
        <!-- <OrderRecord :key="userInfo?.id" :user-info="userInfo" /> -->
      </a-tab-pane>
      <a-tab-pane key="3" title="听课记录">
        <!-- <CourseRecord :key="userInfo?.id" :user-info="userInfo" /> -->
      </a-tab-pane>
      <a-tab-pane key="4" title="优课做题记录">
        <!-- <QuestionRecord :key="userInfo?.id" :user-info="userInfo" /> -->
      </a-tab-pane>
      <a-tab-pane key="5" title="红番茄做题记录">
        <!-- <ExamRecord :key="userInfo?.id" :user-info="userInfo" /> -->
      </a-tab-pane>
      <a-tab-pane
        v-if="auth('users:userRemark:index')"
        key="5"
        title="学员备注"
      >
        <!-- <UserRemark v-if="userInfo?.id" :key="userInfo.id" :user-info="userInfo" /> -->
      </a-tab-pane>
      <a-tab-pane key="6" title="评测报告">
        <!-- <ReportRecord v-if="userInfo?.id" :key="userInfo.id" :user-info="userInfo" /> -->
      </a-tab-pane>
    </a-tabs>
  </BasicDrawer>
</template>

<style scoped>
.value {
  color: #666;
}

.flex-right {
  margin-left: auto !important;
}
/* .arco-drawer-header {
  height: 80px !important;
}

.arco-steps-mode-arrow .arco-steps-item
{
  height:60px !important;
}

.arco-steps-mode-arrow .arco-steps-item:not(:first-child)::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    display: block;
    width: 0;
    height: 0;
    border-top: 32px solid transparent;
    border-bottom: 32px solid transparent;
    border-left: 32px solid var(--color-bg-2);
    content: '';
}
.arco-steps-mode-arrow .arco-steps-item:not(:last-child)::after {
    position: absolute;
    top: 0;
    right: -36px;
    z-index: 2;
    display: block;
    clear: both;
    width: 0;
    height: 0;
    border-top: 32px solid transparent;
    border-bottom: 28px solid transparent;
    content: '';
} */

/* .arco-steps-mode-arrow .arco-steps-item-finish
 {
  background-color:rgb(247, 248, 250);
 } */
.timeline {
  padding: 15px 20px 0px 0px !important;
}
.icon-edit {
  cursor: pointer;
  opacity: 0.1;
}
.icon-edit:hover {
  opacity: 1;
}
.flex {
  padding: 0px 10px;
  display: flex;
  align-items: center;
}
.line {
  margin-right: 5px;
  width: 5px;
  height: 13px;
  background: rgb(var(--primary-5));
}
.icon-phone {
  color: #666;
  cursor: pointer;
  font-size: 25px !important;
  margin-left: 5px !important;
  animation: shake 1s infinite; /* 应用动画 */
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
