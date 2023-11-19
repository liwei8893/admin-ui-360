<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup lang="ts">
import { Message } from '@arco-design/web-vue'
import type { Ref } from 'vue'
import commonApi from '@/api/common'
import tool from '@/utils/tool'

interface PropsType {
  modelValue: {
    url: string
    templateUrl: string
  }
}
const props = defineProps<PropsType>()

const visible: Ref<boolean> = ref(false)

const open = () => visible.value = true
const close = () => visible.value = false

function upload(options) {
  Message.info('文件上传导入中...')

  const dataForm = {
    file: options.fileItem.file,
  }
  commonApi.importExcel(props.modelValue.url, dataForm).then((res) => {
    const { data } = res
    data.success && Message.success(data.message || '导入成功')
    close()
  })
  return {
    abort: () => {
    },
  }
}

function sendDownload() {
  Message.info('请求服务器下载文件中...')
  const url = props.modelValue.templateUrl
  if (/^(http|https)/g.test(url)) {
    window.open(url)
  }
  else {
    commonApi.download(url).then((res) => {
      tool.download(res)
      Message.success('请求成功，文件开始下载')
    })
  }
}

defineExpose({ open, close })
</script>

<template>
  <a-modal v-model:visible="visible" :footer="false" draggable @cancel="close">
    <template #title>
      导入
    </template>
    <a-upload draggable :custom-request="upload" :show-file-list="false" accept=".xlsx,.xls">
      <template #upload-button>
        <div
          style="background-color: var(--color-fill-2); border: 1px dashed var(--color-fill-4);"
          class="rounded p-7 text-center"
        >
          <div>
            <icon-upload class="text-5xl text-gray-400" />
            <div class="font-bold text-red-600">
              导入Excel
            </div>
            将文件拖到此处，或<span style="color: #3370FF">点击上传</span>，只能上传 xls/xlsx 文件
          </div>
        </div>
      </template>
    </a-upload>
    <div class="mt-5 text-right italic">
      <a-link @click="sendDownload()">
        下载Excel模板
      </a-link>
    </div>
  </a-modal>
</template>
