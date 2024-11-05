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
import generate from '@/api/setting/generate'
import { copy } from '@/utils/common'
import { Message } from '@arco-design/web-vue'
import { ref } from 'vue'

const activeTab = ref('controller')
const visible = ref(false)
const previewCode = ref([])

async function open(id) {
  const response = await generate.preview({ id })
  if (response.success) {
    previewCode.value = response.data
    visible.value = true
  }
  else {
    Message.info(response.message)
  }
}

async function copyCode(code) {
  await copy(code)
}

defineExpose({ open })
</script>

<template>
  <a-modal v-model:visible="visible" width="1000px" :footer="false">
    <template #title>
      预览代码
    </template>
    <a-tabs v-model:active-key="activeTab">
      <a-tab-pane
        v-for="item in previewCode"
        :key="item.name"
        :title="item.tab_name"
      >
        <div class="relative">
          <ma-code-editor v-model="item.code" readonly is-bind :language="item.lang" :height="600" />
          <a-button class="copy-button" type="primary" @click="copyCode(item.code)">
            <icon-copy /> 复制
          </a-button>
        </div>
      </a-tab-pane>
    </a-tabs>
  </a-modal>
</template>

<style scoped>
.copy-button {
  position: absolute;
  right: 15px;
  top: 0px;
  z-index: 999;
}
</style>
