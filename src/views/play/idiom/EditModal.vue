<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { Message } from '@arco-design/web-vue'
import { cloneDeep } from 'lodash-es'
import { useApi } from '@/api'

const emit = defineEmits<{
  (e: 'ok'): void
}>()
const isEdit = ref(false)
const visible = ref(false)
interface FormData {
  id?: number
  board: string[]
  words: Recordable[]
  created_at?: string
  updated_at?: string
}
const DefaultFormData: FormData = {
  id: 0,
  board: [],
  words: [],
}
const formData = ref<FormData>({ ...DefaultFormData })

const area = ref(0)
const gridStyle = ref<CSSProperties>({})
watch(area, (data) => {
  if (isEdit.value)
    return
  formData.value.board = Array.from({ length: data * data }, () => '')
  gridStyle.value = {
    gridTemplateColumns: `repeat(${data}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${data}, minmax(0, 1fr))`,
  }
}, { immediate: true })

const curIndex = ref()
function handleItem(idx: number) {
  curIndex.value = idx
}

function handleSetWord() {
  if (!curIndex.value) {
    Message.info('请选择单元格')
    return
  }
  const word = formData.value.board[curIndex.value]
  if (word === '') {
    Message.error('当前单元格为空')
    return
  }
  if (formData.value.words.some(word => word.index === curIndex.value)) {
    formData.value.words = formData.value.words.filter(word => word.index !== curIndex.value)
    return
  }
  formData.value.words.push({ index: curIndex.value, word })
}

async function open(params: FormData, edit: boolean) {
  isEdit.value = edit
  if (!edit) {
    const { data } = await useApi.play.playIdiom.getMaxId()
    formData.value.id = data.id + 1
    area.value = 9
  }
  else {
    // 编辑,编辑时把答案合并到画板
    formData.value = cloneDeep(params)
    formData.value.words.forEach((word) => {
      formData.value.board[word.index] = word.word
    })
    area.value = Math.sqrt(formData.value.board.length)
  }
  visible.value = true
}

async function handleOk() {
  // 保存到数据库
  if (!formData.value.words.length) {
    Message.error('最少需要设置一个填空')
    return false
  }
  // 画板里填空的数据过滤掉
  formData.value.board = formData.value.board.map((item, index) => {
    if (formData.value.words.some(word => word.index === index)) {
      item = ''
    }
    return item
  })
  // 填空的顺序打乱
  formData.value.words.sort(() => Math.random() - 0.5)
  if (isEdit.value) {
    await useApi.play.playIdiom.update(formData.value.id, formData.value)
    Message.success('修改成功')
  }
  else {
    await useApi.play.playIdiom.save(formData.value)
    Message.success('保存成功')
  }
  emit('ok')
  return true
}

function handleClose() {
  formData.value = { ...DefaultFormData }
  area.value = 0
  return true
}
defineExpose({ open })
</script>

<template>
  <a-modal v-model:visible="visible" fullscreen title="成语接龙" :on-before-ok="handleOk" :on-before-cancel="handleClose" ok-text="保存关卡">
    <div class="flex justify-center items-center">
      <div class="relative h-[632px] w-[632px] border-[1px]">
        <div class="grid grid-cols-9 h-full" :style="gridStyle">
          <div
            v-for="(_, index) in formData.board" :key="index"
            class="flex justify-center items-center cursor-pointer select-none border hover:bg-gray-200"
            :class="{
              '!bg-green-200': curIndex === index,
              '!bg-red-200 p-[2px]': formData.words.some((word) => word.index === index),
            }"
            @click="handleItem(index)"
          >
            <a-input v-model="formData.board[index]" class="item-input h-full text-center text-base" :max-length="1" />
          </div>
        </div>
      </div>
      <div class="ml-8 h-full space-y-4">
        <div class="flex items-center">
          <span class="shrink-0">当前关卡数:</span>
          <span class="ml-4 text-red-400 font-bold">{{ formData.id }}</span>
        </div>
        <div class="flex items-center">
          <span class="shrink-0">区域数:</span>
          <a-input-number v-model="area" :min="9" />
        </div>
        <div class="grid grid-cols-3 w-[212px] border">
          <div v-for="words in formData.words" :key="words.index" class="h-[70px] w-[70px] flex justify-center items-center cursor-pointer select-none border hover:bg-gray-200">
            {{ words.word }}
          </div>
        </div>
        <div class="space-x-4">
          <a-button type="primary" @click="handleSetWord">
            设置填空
          </a-button>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<style scoped>
.item-input :deep(.arco-input) {
  text-align: center;
  font-size: 16px;
}
</style>
