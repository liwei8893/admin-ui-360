<script setup lang="tsx">
import { Message, Notification } from '@arco-design/web-vue'
import { useRouter } from 'vue-router'
import commonApi from '@/api/common'
import { useMessageStore, useUserStore } from '@/store'
import { info } from '@/utils/common'
import tool from '@/utils/tool'
import WsMessage from '@/ws-serve/message'
import MessageNotification from './components/message-notification.vue'
import Setting from './components/setting.vue'

export interface MessageItem {
  id: number
  content_id: number
  content_type: string
  title: string
  send_by: number
  content: string
  created_by?: number
  updated_by?: number
  created_at: string
  updated_at: string
  remark?: string
  send_user: {
    id: number
    username: string
    nickname: string
    avatar?: string
  }
}

const messageStore = useMessageStore()
const userStore = useUserStore()
const setting = useTemplateRef('setting')
const router = useRouter()
const isFullScreen = ref(false)
const showLogoutModal = ref(false)

async function handleSelect(name) {
  if (name === 'userCenter')
    await router.push({ name: 'userCenter' })

  if (name === 'clearCache') {
    const res = await commonApi.clearAllCache()
    res.success && Message.success(res.message)
  }
  if (name === 'logout') {
    showLogoutModal.value = true
    const appElement = document.querySelector<HTMLElement>('#app')
    if (appElement) {
      appElement.style.filter = 'grayscale(1)'
    }
  }
}

async function handleLogout() {
  await userStore.logout()
  const appElement = document.querySelector<HTMLElement>('#app')
  if (appElement) {
    appElement.style.filter = 'grayscale(0)'
  }
  window.location.href = '/'
}

function handleLogoutCancel() {
  const appElement = document.querySelector<HTMLElement>('#app')
  if (appElement) {
    appElement.style.filter = 'grayscale(0)'
  }
}

function screen() {
  tool.screen(document.documentElement)
  isFullScreen.value = !isFullScreen.value
}

const Wsm = new WsMessage()
Wsm.connection()
Wsm.getMessage()

// 请求通知权限
async function requestNotificationPermission() {
  if ('Notification' in window) {
    const permission = await window.Notification.requestPermission()
    return permission === 'granted'
  }
  return false
}

// 发送通知
function sendNotification(title: string, options?: NotificationOptions) {
  if ('Notification' in window && window.Notification.permission === 'granted') {
    if (options?.body) {
      const parser = new DOMParser()
      const doc = parser.parseFromString(options.body, 'text/html')
      options.body = doc.body.textContent || ''
    }
    const _ = new window.Notification(title, options)
  }
}

// 在合适的地方调用请求权限和发送通知
async function handleNotification(title: string, content: string) {
  const hasPermission = await requestNotificationPermission()
  if (hasPermission) {
    sendNotification(title, {
      body: content,
      icon: 'https://oss.hgyk365.com/uploadfile/20250423/773564790437072897.png',
    })
  }
}
// 分配消息提醒 --潘唯加
function handleNotificationBottomRight(message: MessageItem) {
  const { close } = Notification.info({
    title: message.title,
    content: () => (
      <div>
        <div
          class="cursor-pointer"
          v-html={message.content}
          onClick={() => {
            close()
            router.push({ path: '/crm/user' })
          }}
        >
        </div>
      </div>
    ),
    position: 'bottomRight',
    closable: true,
    icon: () => (<img class="h-[25px] w-[25px]" src="https://oss.hgyk365.com/uploadfile/20250423/773564790437072897.png" alt="" />),
    duration: 0,
  })
}
// 修改 Wsm.ws 监听事件
Wsm.ws?.on('ev_new_message', (msg: string, data: MessageItem[]) => {
  if (data.length > messageStore.messageList.length) {
    const lastMessage = data[0]
    if (lastMessage.title === '客户分配消息提醒') {
      handleNotification(lastMessage.title, lastMessage.content) // 触发浏览器通知
      handleNotificationBottomRight(lastMessage)
    }
    else {
      info('新消息提示', '您有新的消息，请注意查收！')
    }
  }
  messageStore.messageList = data
})
</script>

<template>
  <div class="mr-2 w-full flex justify-end lg:w-auto lg:justify-between">
    <a-space class="mr-0 lg:mr-5" size="medium">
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
          @click="setting?.open()"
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
        >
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

<style scoped>
:deep(.arco-avatar-text) {
  top: 1px;
}
:deep(.arco-divider-horizontal) {
  margin: 5px 0;
}
.avatar {
  cursor: pointer;
  margin-top: 6px;
}
</style>
