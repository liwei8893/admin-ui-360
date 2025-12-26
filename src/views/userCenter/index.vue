<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup>
import { Message } from '@arco-design/web-vue'
import commonApi from '@/api/common'
import user from '@/api/system/user'
import { useUserStore } from '@/store'
import ModifyPassword from './components/modifyPassword.vue'
import UserInfomation from './components/userInfomation.vue'

const userStore = useUserStore()
const userInfo = reactive({
  ...userStore.user,
})

const loginLogList = ref([])
const operationLogList = ref([])

const requestParams = reactive({
  username: userStore.user.username,
  pageSize: 5,
})

onMounted(() => {
  commonApi.getLoginLogList(Object.assign(requestParams, { orderBy: 'login_time', orderType: 'desc' })).then((res) => {
    loginLogList.value = res.data.items
  })

  commonApi.getOperationLogList(Object.assign(requestParams, { orderBy: 'created_at', orderType: 'desc' })).then((res) => {
    operationLogList.value = res.data.items
  })
})

userInfo.avatar = (userStore.user && userStore.user.avatar) ? userStore.user.avatar : '/avatar.jpg'

watch(
  () => userInfo.avatar,
  async (newAvatar) => {
    if (newAvatar) {
      const response = await user.updateInfo({ id: userInfo.id, avatar: newAvatar })
      if (response.success) {
        Message.success('头像修改成功')
        userStore.user.avatar = newAvatar
      }
    }
  },
)
</script>

<script>
export default { name: 'UserCenter' }
</script>

<template>
  <div class="block">
    <div class="user-header rounded-sm text-center">
      <ma-upload v-model="userInfo.avatar" rounded class="mt-2.5" />

      <div>
        <a-tag size="large" class="mt-3 rounded-full!" color="#165dff">
          {{ userStore.user && userStore.user.nickname || userStore.user && userStore.user.username }}
        </a-tag>
      </div>
    </div>

    <a-layout-content class="block lg:flex lg:justify-between">
      <div class="ma-content-block mt-3 w-full p-4 lg:w-6/12">
        <a-tabs type="rounded">
          <a-tab-pane key="info" title="个人资料">
            <UserInfomation />
          </a-tab-pane>
          <a-tab-pane key="safe" title="安全设置">
            <ModifyPassword />
          </a-tab-pane>
        </a-tabs>
      </div>
      <div class="ma-content-block ml-0 mt-3 w-full p-4 lg:ml-3 lg:w-6/12">
        <a-tabs type="rounded">
          <a-tab-pane key="login-log" title="登录日志">
            <a-timeline class="mt-3 pl-5">
              <a-timeline-item
                v-for="(item, idx) in loginLogList"
                :key="idx"
                :label="`地理位置；${item.ip_location}，操作系统：${item.os}`"
              >
                您于 {{ item.login_time }} 登录系统，{{ item.message }}
              </a-timeline-item>
            </a-timeline>
          </a-tab-pane>
          <a-tab-pane key="operation-log" title="操作日志">
            <a-timeline class="mt-3 pl-5">
              <a-timeline-item
                v-for="(item, idx) in operationLogList"
                :key="idx"
                :label="`地理位置；${item.ip_location}，方式：${item.method}，路由：${item.router}`"
              >
                您于 {{ item.created_at }} 执行了 {{ item.service_name }}
              </a-timeline-item>
            </a-timeline>
          </a-tab-pane>
        </a-tabs>
      </div>
    </a-layout-content>
  </div>
</template>

<style scoped>
.user-header {
  width: 100%;
  height: 200px;
  background: url('@/assets/userBanner.jpg') no-repeat;
  background-size: cover;
}
</style>
