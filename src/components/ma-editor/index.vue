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
import type { EditorOptions } from 'tinymce'
import type { Ref } from 'vue'
import { useAppStore } from '@/store'
import { auth } from '@/utils/common'
import { Message } from '@arco-design/web-vue'
import Resource from '@cps/basic-select/src/components/Resource.vue'
import { useQiniuUpload } from '@cps/qiniu-upload'
import Editor from '@tinymce/tinymce-vue'
import { initPlugins, initToolbar } from './hooks'
import 'tinymce/tinymce'
import 'tinymce/icons/default'
import 'tinymce/models/dom'
import 'tinymce/themes/silver'

// 高级列表
import 'tinymce/plugins/advlist'

// 锚点
import 'tinymce/plugins/anchor'

// 自动链接
import 'tinymce/plugins/autolink'

// 自动存稿
import 'tinymce/plugins/autosave'

// 特殊字符
import 'tinymce/plugins/charmap'

// 编辑源码
import 'tinymce/plugins/code'

// 代码示例
import 'tinymce/plugins/codesample'

// 文字方向
import 'tinymce/plugins/directionality'

// 表情
import 'tinymce/plugins/emoticons'

// 全屏
import 'tinymce/plugins/fullscreen'

// 帮助
import 'tinymce/plugins/help'

// 插入编辑图片
import 'tinymce/plugins/image'

// 引入css
import 'tinymce/plugins/importcss'

// 插入日期时间
import 'tinymce/plugins/insertdatetime'

// 超链接
import 'tinymce/plugins/link'

// 列表插件
import 'tinymce/plugins/lists'

// 插入编辑媒体
import 'tinymce/plugins/media'

// 插入不间断空格
import 'tinymce/plugins/nonbreaking'

// 插入分页符
import 'tinymce/plugins/pagebreak'

// 预览
import 'tinymce/plugins/preview'

// 快速工具栏
import 'tinymce/plugins/quickbars'

// 保存
import 'tinymce/plugins/save'

// 查找替换
import 'tinymce/plugins/searchreplace'

// 表格
import 'tinymce/plugins/table'

// 显示元素范围
import 'tinymce/plugins/visualblocks'

// 显示不可见字符
import 'tinymce/plugins/visualchars'
import 'tinymce/plugins/wordcount'

const props = withDefaults(defineProps<{
  modelValue?: string
  height?: number
  id?: string
}>(), {
  modelValue: '',
  height: 400,
  id: `tinymce${new Date().getTime().toString()}`,
})
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const appStore = useAppStore()

const content = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const resourceFile = ref('')
const resource = ref()
const resourceAuth = ref(false)
const resourceVisible: Ref<boolean> = ref(false)

const initConfig = reactive<Partial<EditorOptions>>({
  branding: false, // 菜单栏显隐
  content_css: ['/tinymce/skins/content/default/content.css'],
  contextmenu: ['copy paste'],
  external_plugins: { 'kityformula-editor': '/tinymce/plugins/kityformula-editor/plugin.js' },
  font_size_formats: '12px 14px 16px 18px 20px 24px 26px 28px 30px 32px 34px 36px 38px',
  height: props.height,
  images_upload_handler: (blobInfo, progress) => new Promise((resolve, reject) => {
    const file = new File([blobInfo.blob()], blobInfo.filename(), { type: blobInfo.blob().type })
    console.log(file)

    useQiniuUpload({
      file,
      next: (response) => {
        const percent = Math.floor(response.percent)
        progress(percent)
      },
      complete: (res) => {
        resolve(res.url)
      },
      error: (err) => {
        Message.error(err.message)
        reject(err.message)
      },
    })
  }),
  language: 'zh_CN',
  language_url: '/tinymce/i18n/zh_CN.js',
  menubar: false,
  plugins: [...initPlugins],
  setup: (editor) => {
    editor.on('init', () => {
      editor.getBody().style.fontSize = '14px'
    })
    if (auth('system:attachment:index')) {
      resourceAuth.value = true
      editor.ui.registry.addButton('resource', {
        text: '资源选择器',
        onAction: () => (resourceVisible.value = true),
      })
    }
  },
  skin_url: appStore.mode === 'light' ? '/tinymce/skins/ui/tinymce-5' : '/tinymce/skins/ui/tinymce-5-dark',
  toolbar: [...initToolbar],
  toolbar_mode: 'wrap',
})

watch(
  () => resourceFile.value,
  (file) => {
    if (!file)
      return
    let tmp = ''
    if (file.includes('.jpg')
      || file.includes('.png')
      || file.includes('.bmp')
      || file.includes('.jpeg')
      || file.includes('.svg')
      || file.includes('.gif')
    ) {
      tmp = `<img src=${file}  alt=""/>`
    }

    if (file.includes('.mp4'))
      tmp = `<video src=${file} controls /> `

    content.value = content.value ? content.value + tmp : tmp
    resourceVisible.value = false
    resourceFile.value = ''
  },
)
</script>

<script lang="ts">
export default { name: 'MaEditor' }
</script>

<template>
  <div>
    <Editor :id="props.id" v-model="content" :init="initConfig" />

    <a-modal v-model:visible="resourceVisible" :width="1080" :footer="false" draggable>
      <template #title>
        资源选择器
      </template>
      <Resource v-if="resourceAuth && resourceVisible" ref="resource" v-model="resourceFile" multiple />
    </a-modal>
  </div>
</template>
