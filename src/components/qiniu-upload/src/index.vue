<script lang="ts" setup>
import type { FileItem } from '@arco-design/web-vue'
import type { CompleteParams, ErrorCallbackType, ProgressCallbackType } from '@cps/qiniu-upload'
import { Message } from '@arco-design/web-vue'
import { useQiniuUpload } from '@cps/qiniu-upload'
import { buildUUID } from '@/utils'

const props = defineProps({
  multiple: { type: Boolean, default: true },
  modelValue: { type: String, default: '' },
  title: { type: String, default: 'buttonText' },
  icon: { type: String, default: 'icon-plus' },
  rounded: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  size: { type: Number, default: 200 * 1024 * 1024 },
  limit: { type: Number, default: 0 },
  tip: { type: String, default: undefined },
  type: { type: String, default: 'image' },
  accept: { type: String, default: '*' },
  fileType: { type: String, default: 'button' },
  showList: { type: Boolean, default: true },
})
const emit = defineEmits(['update:modelValue', 'done'])

const accept = ref()
const draggable = ref(false)
const fileItemInit: FileItem = {
  uid: buildUUID(),
  status: 'init',
  percent: 100,
  url: '',
}
const currentItem = ref<FileItem>({ ...fileItemInit })

watch(() => currentItem.value.url, (url) => {
  emit('update:modelValue', url)
}, { immediate: true })

function init() {
  if (props.type === 'image') {
    accept.value = props.accept !== '*' ? '.jpg,jpeg,.gif,.png,.svg,.bpm,.webp' : props.accept
    if (props.modelValue) {
      currentItem.value.url = props.modelValue
      currentItem.value.status = 'done'
    }
  }
}

async function handleQiniuUpload(options) {
  if (!options.fileItem)
    return
  const file = options.fileItem.file
  currentItem.value = options.fileItem

  const next = (response: ProgressCallbackType) => {
    currentItem.value.percent = Math.floor(response.percent)
  }
  const error = (err: ErrorCallbackType) => {
    Message.error(err.message)
  }
  const complete = (res: CompleteParams) => {
    currentItem.value!.status = 'done'
    emit('update:modelValue', res.url)
    emit('done', res)
  }
  await useQiniuUpload({ file, next, complete, error })
}

function removeSignImage() {
  currentItem.value = fileItemInit
}

async function removeFile() {
  try {
    currentItem.value = fileItemInit
    return true
  }
  catch (e) {
    console.error(e)
    Message.error('获取文件Hash失败，请重试')
    return false
  }
}

init()
</script>

<script lang="ts">
export default { name: 'QiniuUpload' }
</script>

<template>
  <div class="inline-block w-full">
    <div v-if="props.type === 'image'" class="upload-image flex">
      <div v-if="['done', 'uploading'].includes(currentItem.status)" :class="`image-list ${props.rounded ? 'rounded-full' : ''}`">
        <a-progress
          v-if="currentItem.status === 'uploading' && currentItem.percent < 100"
          :percent="currentItem.percent"
          animation
          type="circle"
          size="small"
          class="progress"
        />
        <a-button v-if="currentItem.status === 'done'" class="delete" @click="removeSignImage()">
          <template #icon>
            <icon-delete />
          </template>
        </a-button>
        <a-image
          v-if="currentItem.status === 'done'"
          width="130"
          height="130"
          :class="props.rounded ? 'rounded-full' : ''"
          :src="currentItem.url"
        />
      </div>
      <a-upload
        :custom-request="handleQiniuUpload"
        :show-file-list="false"
        :file-list="currentItem.url ? [currentItem.url] : []"
        :accept="accept"
        :disabled="props.disabled"
        :tip="props.tip"
      >
        <template #upload-button>
          <slot name="customer">
            <div
              v-if="currentItem.status === 'init'"
              :class="`upload-skin ${props.rounded ? 'rounded-full' : 'rounded-sm'}`"
            >
              <div class="icon text-3xl">
                <component :is="props.icon" />
              </div>
              <div class="title">
                {{ props.title === 'buttonText' ? '本地上传' : props.title }}
              </div>
            </div>
          </slot>
        </template>
      </a-upload>
    </div>
    <div v-else>
      <a-upload
        :custom-request="handleQiniuUpload"
        :show-file-list="false"
        :accept="accept"
        :disabled="props.disabled"
        :tip="props.tip"
        :draggable="draggable"
        :multiple="props.multiple"
        :show-retry-button="false"
        :show-cancel-button="false"
        @before-remove="removeFile"
      >
        <template v-if="props.fileType === 'drag'" #upload-button>
          <slot name="customer">
            <div
              style="background-color: var(--color-fill-2); border: 1px dashed var(--color-fill-4)"
              class="w-full rounded p-7 text-center"
            >
              <div v-if="currentItem.status === 'init'">
                <icon-upload class="text-5xl text-gray-400" />
                <div class="text-red-600 font-bold">
                  {{ props.title === 'buttonText' ? '本地上传' : props.title }}
                </div>
                将文件拖到此处，或<span style="color: #3370ff">点击上传</span>
              </div>
              <a-progress
                v-if="currentItem.status === 'uploading' && currentItem.percent < 100"
                :percent="currentItem.percent"
                animation
                type="circle"
                size="small"
                class="progress"
              />
            </div>
          </slot>
        </template>
      </a-upload>
      <a-progress v-if="currentItem.status === 'uploading' && currentItem.percent < 100" animation :percent="currentItem.percent" class="mt-2" />
    </div>
  </div>
</template>

<style scoped lang="less">
.upload-skin {
  background-color: var(--color-fill-2);
  border: 1px dashed var(--color-fill-4);
  width: 130px;
  height: 130px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .icon,
  .title {
    color: var(--color-text-3);
  }
}

.image-list {
  cursor: pointer;
  position: relative;
  background-color: var(--color-fill-2);
  width: 130px;
  height: 130px;

  .delete {
    position: absolute;
    z-index: 99;
    right: 3px;
    top: 3px;
    display: none;
  }

  .progress {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translateX(-50%) translateY(-50%);
  }
}

.image-list:hover {
  .delete {
    display: block;
  }
}

.upload-skin:hover {
  border: 1px dashed rgb(var(--primary-6));
}
</style>
