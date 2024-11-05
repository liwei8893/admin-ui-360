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
import monitor from '@/api/system/monitor'
import { Message } from '@arco-design/web-vue'
import { reactive, ref } from 'vue'

const crudRef = ref()

async function kick(row) {
  const response = await monitor.kickUser({ id: row.id })
  response.success && Message.success(response.message)
}

const crud = reactive({
  api: monitor.getOnlineUserPageList,
  showIndex: false,
  operationColumn: true,
  operationWidth: 120,
  pageLayout: 'fixed',
})

const columns = reactive([
  { title: '用户账户', dataIndex: 'username', search: true, width: 180 },
  { title: '用户昵称', dataIndex: 'nickname', width: 180 },
  { title: '登录IP', dataIndex: 'login_ip', width: 180 },
  { title: '登录时间', dataIndex: 'login_time', width: 180 },
])
</script>

<script>
export default { name: 'system:onlineUser' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationCell="{ record }">
        <a-popconfirm content="确实要讲该用户强制退出吗?" position="bottom" @ok="kick(record)">
          <a-link v-auth="['system:onlineUser:kick']">
            <icon-import /> 强制退出
          </a-link>
        </a-popconfirm>
      </template>
    </ma-crud>
  </div>
</template>

<style scoped>

</style>
