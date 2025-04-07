<script setup lang="ts">
import { useApi } from '@/api'
import tool from '@/utils/tool.ts'
import { Message } from '@arco-design/web-vue'
import BasicSelect from '@cps/basic-select/src/BasicSelect.vue'
import Resource from '@cps/basic-select/src/components/Resource.vue'

interface DataItem {
  id: number
  url: string
  origin_name?: string
}
const showModal = ref(false)
const formData = ref<DataItem[]>([])
const periodId = ref()

async function getFileList() {
  const { data } = await useApi.course.chapter.getPeriodsFile({ id: periodId.value })
  formData.value = data.map(item => ({ id: item.id, url: tool.attachUrl(item.url), origin_name: item.origin_name }))
}

async function handleOk(done: (closed: boolean) => void) {
  if (!periodId.value) {
    return
  }
  const params = {
    id: periodId.value,
    fileIds: formData.value.map(item => item.id),
  }
  await useApi.course.chapter.savePeriodsFile(params)
  Message.success('保存成功')
  done(true)
}

function handleClose() {
  formData.value = [] // 关闭时重置表单
}

function openModal(data) {
  periodId.value = data.id
  getFileList()
  showModal.value = true
}

function addItem() {
  formData.value.push({ id: 0, url: '' }) // 添加新项
}

function removeItem(index: number) {
  formData.value.splice(index, 1) // 删除指定项
}

const showResourceModal = ref(false)
const selectResourceUrl = ref('')
const selectResource = ref()
function openResourceModal() {
  showResourceModal.value = true
}
function handleResourceClose() {
  showResourceModal.value = false
}
function handleResourceOk(idx: number) {
  formData.value[idx] = selectResource.value
}
function handleResourceChange(data) {
  selectResource.value = data
}
defineExpose({
  openModal,
})
</script>

<template>
  <a-modal v-model:visible="showModal" title="关联资料" width="800px" v-bind="$attrs" :on-before-ok="handleOk" @close="handleClose">
    <div v-for="(data, index) in formData" :key="index" class="form-item-wrapper">
      <a-form-item :label="data.origin_name || `资料${index + 1}`">
        <div class="w-full">
          <BasicSelect v-model="data.url" type="input" :readonly="false" @on-open="openResourceModal" />
          <a-modal v-model:visible="showResourceModal" title="选择资料" fullscreen @ok="handleResourceOk(index)" @close="handleResourceClose">
            <Resource v-if="showResourceModal" v-model="selectResourceUrl" mime-type="text" @change="handleResourceChange" />
          </a-modal>
        </div>
        <a-button v-if="formData.length > 1" type="outline" status="danger" class="ml-2" @click="removeItem(index)">
          <template #icon>
            <icon-delete />
          </template>
          删除
        </a-button>
      </a-form-item>
    </div>
    <div class="flex justify-end">
      <a-button type="outline" @click="addItem">
        <template #icon>
          <icon-plus />
        </template>
        添加资料
      </a-button>
    </div>
  </a-modal>
</template>

<style scoped>

</style>
