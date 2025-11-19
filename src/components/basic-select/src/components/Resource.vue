<script lang="ts" setup>
import type { DictModel } from '@/store/modules/dict'
import attachmentApi from '@/api/system/attachment'
import { useDictStore } from '@/store'
import tool from '@/utils/tool'

const { returnType = 'url', modelValue, ...props } = defineProps<{
  modelValue: string
  returnType?: string
  mimeType?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', returnType: string): void
  (e: 'change', item: Recordable): void
}>()
const userStore = useUserStore()
const isOnlyMe = ref(true)
const mimeType = ref(props.mimeType)
const sliderData = ref<DictModel[]>([])
const uploadFile = ref()
const attachmentList = ref<Recordable[]>([])
const pageInfo = ref({
  total: 1,
  currentPage: 1,
})
const resourceLoading = ref(true)
const pageSize = ref(20)
const filename = ref()
const hash = ref('')
const selected = ref('')
const rl = ref()
const activeFileId = ref<number>()
const dictStore = useDictStore()
onMounted(async () => {
  sliderData.value = [{ title: '所有', key: 'all', id: 0 }, ...(dictStore.getDict?.attachment_type || [])]
  await getAttachmentList()
})

watch(() => selected.value, (url) => {
  emit('update:modelValue', url)
})

function getStoreMode(mode: 1 | 2 | 3 | 4 = 4) {
  const modeMap = {
    1: 'LOCAL',
    2: 'OSS',
    3: 'QINIU',
    4: 'COS',
  }
  return modeMap[mode]
}

async function getAttachmentList(params = {}) {
  const requestParams = { pageSize: pageSize.value, orderBy: ['id'], orderType: ['desc'], mime_type: mimeType.value, ...filename.value && { origin_name: filename.value }, ...hash.value && { hash: hash.value }, ...params }
  if (isOnlyMe.value) {
    requestParams.created_by = userStore.getUserInfo.id
  }
  resourceLoading.value = true
  const response = await attachmentApi.getPageList(requestParams)
  pageInfo.value = response?.data?.pageInfo
  attachmentList.value = response?.data?.items
  resourceLoading.value = false
}

async function handlerClick(item) {
  mimeType.value = item[0] === 'all' ? undefined : item[0]
  await getAttachmentList()
}

async function searchFile() {
  await getAttachmentList()
}
function getRealUrl(item) {
  return !/^(http|https)/.test(item.url) ? tool.attachUrl(item.url, getStoreMode(item.storage_mode)) : item.url
}
function selectFile(item, index) {
  activeFileId.value = item.id
  item.url = getRealUrl(item)
  selected.value = item[returnType]
  emit('change', item)
}

async function changePage(page) {
  await getAttachmentList({ page })
}
</script>

<script lang="ts">
export default { name: 'Resource' }
</script>

<template>
  <div class="resource-container h-full w-full rounded-sm p-2 lg:flex lg:justify-between">
    <div class="w-full p-2 shadow lg:w-1/5">
      <ma-tree-slider
        v-model="sliderData"
        search-placeholder="搜索资源类型"
        :field-names="{ title: 'title', key: 'key' }"
        icon="icon-folder"
        :selected-keys="['all']"
        @click="handlerClick"
      />
    </div>
    <div class="mt-3 w-full flex flex-col lg:ml-3 lg:mt-2">
      <div class="lg:flex lg:justify-between">
        <div class="flex gap-4">
          <a-input
            v-model="filename"
            class="input-search mt-2 lg:mt-0"
            placeholder="文件名搜索"
            @press-enter="searchFile"
          />
          <a-input
            v-model="hash"
            class="input-search mt-2 lg:mt-0"
            placeholder="HASH搜索"
            @press-enter="searchFile"
          />
          <a-checkbox v-model="isOnlyMe">
            只看自己
          </a-checkbox>
        </div>
        <a-space>
          <a-button type="primary" @click="searchFile">
            搜索
          </a-button>
          <QiniuUpload v-model="uploadFile" type="file" @done="getAttachmentList()" />
        </a-space>
      </div>
      <a-spin :loading="resourceLoading" tip="数据加载中..." class="h-full">
        <div v-if="attachmentList && attachmentList.length > 0" ref="rl" class="resource-list mt-2">
          <div
            v-for="(item, index) in attachmentList"
            :key="item.hash"
            class="item rounded-sm"
            :class="{ active: activeFileId === item.id }"
            @click="selectFile(item, index)"
          >
            <img
              v-if="item.mime_type.includes('image')"
              :src="getRealUrl(item)"
              alt=""
            >
            <div v-else class="h-full w-full flex items-center justify-center text-3xl">
              {{ `.${item.suffix}` }}
            </div>
            <a-tooltip position="bottom">
              <div class="file-name">
                {{ item.origin_name }}
              </div>
              <template #content>
                <div>源名称：{{ item.origin_name }}</div>
                <div>存储名称：{{ item.object_name }}</div>
                <div>存储目录：{{ item.storage_path }}</div>
                <div>上传时间：{{ item.created_at }}</div>
                <div>文件大小：{{ item.size_info }}</div>
                <div>存储模式：{{ getStoreMode(item.storage_mode) }}</div>
              </template>
            </a-tooltip>
          </div>
        </div>
        <a-empty v-else class="mt-10" />
      </a-spin>
      <div class="lg:flex lg:justify-between">
        <a-pagination
          v-model:current="pageInfo.currentPage"
          v-model:page-size="pageSize"
          :total="pageInfo.total"
          @change="changePage"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.input-search {
  width: 252px;
}
.resource-list {
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  flex-direction: row;
  align-content: center;
  .item {
    width: 130px;
    height: 130px;
    border: 2px solid var(--color-fill-1);
    margin-right: 10px;
    margin-bottom: 20px;
    background-color: var(--color-fill-1);
    cursor: pointer;
    position: relative;
    .file-name {
      position: absolute;
      bottom: 0;
      height: 23px;
      width: 100%;
      background: rgba(100, 100, 100, 0.3);
      line-height: 23px;
      font-size: 12px;
      overflow: hidden;
      padding: 0 10px;
      text-align: center;
      text-overflow: ellipsis;
      color: #fff;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
  .item:hover {
    border: 2px solid rgb(var(--primary-6));
  }
  .item.active {
    border: 2px solid rgb(var(--primary-6));
  }
  .item.active::after {
    content: '';
    position: absolute;
    width: 126px;
    height: 126px;
    z-index: 2;
    top: 0;
    background: rgba(var(--primary-5), 0.2);
  }
}
</style>
