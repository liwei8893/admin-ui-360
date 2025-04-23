<script setup>
import commonApi from "@/api/common";
import { useAppStore, useMessageStore, useUserStore } from "@/store";
import { info } from "@/utils/common";
import tool from "@/utils/tool";
import WsMessage from "@/ws-serve/message";
import { Message, Notification } from "@arco-design/web-vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
 
import MessageNotification from "./components/message-notification.vue";
import Setting from "./components/setting.vue";

const { t } = useI18n();
const messageStore = useMessageStore();
const userStore = useUserStore();
const appStore = useAppStore();
const setting = ref(null);
const router = useRouter();
const isFullScreen = ref(false);
const showLogoutModal = ref(false);

async function handleSelect(name) {
  if (name === "userCenter") await router.push({ name: "userCenter" });

  if (name === "clearCache") {
    const res = await commonApi.clearAllCache();
    res.success && Message.success(res.message);
  }
  if (name === "logout") {
    showLogoutModal.value = true;
    document.querySelector("#app").style.filter = "grayscale(1)";
  }
}
//分配消息提醒 --潘唯加
const handleNotificationBottomRight = () => {
  Notification.info({
    title: "客户分配消息提醒",
    content: () => h('div', { innerHTML: `<a style=" cursor: pointer;">新进<b style="color:red">${10}</b>个客户，请及时跟进<span style="color:red;font-size:13px;">点击查看</span></a>`,  onClick: () =>{alert('跳转')} ,}),
    position: "bottomRight",
    closable: true, 
    icon: () =>
      //如果官方提供的四种icon消息类型无法满足可以自定义设置的icon
      h("img", {
        src: new URL('../../assets/ma-icons/lb.png',import.meta.url).href, // 设置图片链接
        alt: "", // 设置图片描述
        width: "25",
        class:'arco-notification-wrapper-body'
      }),
    // class: 'arco-notification-wrapper-body', // 应用自定义的类名
    duration: 0, //6秒消失
  });
};
async function handleLogout() {
  await userStore.logout();
  document.querySelector("#app").style.filter = "grayscale(0)";
  window.location.href = "/";
}

function handleLogoutCancel() {
  document.querySelector("#app").style.filter = "grayscale(0)";
}

function screen() {
  handleNotificationBottomRight();
  tool.screen(document.documentElement);
  isFullScreen.value = !isFullScreen.value;
}

 
const Wsm = new WsMessage();
Wsm.connection();
Wsm.getMessage();

Wsm.ws.on("ev_new_message", (msg, data) => {
  if (data.length > messageStore.messageList.length)
    info("新消息提示", "您有新的消息，请注意查收！"); //这里判断下逻辑，如果是分配客户消息，在底部弹出一个框子，并且可以点击

  messageStore.messageList = data;
});
</script>

<template>
  <div class="mr-2 w-full flex justify-end lg:w-auto lg:justify-between">
 
    <a-space class="mr-0 lg:mr-5" size="medium">
      <!-- <a-tooltip :content="$t('sys.search')">
        <a-button :shape="'circle'" class="hidden lg:inline">
          <template #icon>
            <icon-search />
          </template>
        </a-button>
      </a-tooltip> -->

      <!-- <a-tooltip content="锁屏">
        <a-button :shape="'circle'" class="hidden lg:inline">
          <template #icon>
            <icon-lock />
          </template>
        </a-button>
      </a-tooltip> -->

      <a-tooltip
        :content="
          isFullScreen ? $t('sys.closeFullScreen') : $t('sys.fullScreen')
        "
      >
        <a-button shape="circle" class="hidden lg:inline" @click="screen">
          <template #icon>
            <icon-fullscreen-exit v-if="isFullScreen" />
            <icon-fullscreen v-else />
          </template>
        </a-button>
      </a-tooltip>

      <a-trigger trigger="click">
        <a-button shape="circle">
          <template #icon>
            <a-badge
              v-if="messageStore.messageList.length > 0"
              :count="5"
              dot
              :dot-style="{ width: '5px', height: '5px' }"
            >
              <icon-notification />
            </a-badge>
            <icon-notification v-else />
          </template>
        </a-button>

        <template #content>
          <MessageNotification />
        </template>
      </a-trigger>

      <a-tooltip :content="$t('sys.pageSetting')">
        <a-button
          shape="circle"
          class="hidden lg:inline"
          @click="setting.open()"
        >
          <template #icon>
            <icon-settings />
          </template>
        </a-button>
      </a-tooltip>
    </a-space>
    <a-dropdown trigger="hover" @select="handleSelect">
      <a-avatar class="avatar bg-blue-500 text-3xl" style="top: -1px">
        <img
          :src="
            userStore.user && userStore.user.avatar
              ? userStore.user.avatar
              : '/avatar.jpg'
          "
        />
      </a-avatar>

      <template #content>
        <a-doption value="userCenter">
          <icon-user /> {{ $t("sys.userCenter") }}
        </a-doption>
        <a-doption value="clearCache">
          <icon-delete /> {{ $t("sys.clearCache") }}
        </a-doption>
        <a-divider style="margin: 5px 0" />
        <a-doption value="logout">
          <icon-poweroff /> {{ $t("sys.logout") }}
        </a-doption>
      </template>
    </a-dropdown>

    <a-modal
      v-model:visible="showLogoutModal"
      @ok="handleLogout"
      @cancel="handleLogoutCancel"
    >
      <template #title>
        {{ $t("sys.logoutAlert") }}
      </template>
      <div>{{ $t("sys.logoutMessage") }}</div>
    </a-modal>

    <Setting ref="setting" />
  </div>
</template>

<style scoped >
:deep(.arco-avatar-text) {
  top: 1px;
}
:deep(.arco-divider-horizontal) {
  margin: 5px 0;
}
 
@keyframes shake {
  0%, 100% { transform: translateY(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateY(-10px); }
  20%, 40%, 60%, 80% { transform: translateY(10px); }
}
 
:deep(.arco-notification-icon) {
  padding-left: 100px !important;
  animation: shake 2s infinite !important;
}
.avatar {
  cursor: pointer;
  margin-top: 6px;
}
</style>
