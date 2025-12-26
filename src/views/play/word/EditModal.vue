<script setup lang="ts">
import type { WordDict } from '@/api/play/playWord'
import { Message } from '@arco-design/web-vue'
import { cloneDeep } from 'lodash-es'
import { useApi } from '@/api'
import tool from '@/utils/tool'

const emit = defineEmits<{
  (e: 'ok'): void
}>()
const isEdit = ref(false)
const visible = ref(false)
interface FormData extends WordDict {
  id?: number
  word_card: { word: string, isOk: boolean }[]
  created_at?: string
  updated_at?: string
}
const DefaultFormData: FormData = {
  id: 0,
  word: '',
  uk: '',
  uk_speech: '',
  us: '',
  us_speech: '',
  trs: [],
  word_card: [{ word: '', isOk: false }, { word: '', isOk: false }, { word: '', isOk: false }],
}
const formData = ref<FormData>({ ...DefaultFormData })
const word = ref('')

async function open(params: FormData, edit: boolean) {
  isEdit.value = edit
  if (!edit) {
    const { data } = await useApi.play.playWord.getMaxId()
    formData.value.id = data.id + 1
  }
  else {
    // 编辑,编辑时把答案合并到画板
    formData.value = cloneDeep(params)
    word.value = params.word
  }
  visible.value = true
}

const getWordLoading = ref(false)
async function getWordDict(word: string) {
  getWordLoading.value = true
  const { data } = await useApi.play.playWord.getWordDict({ word }).finally(() => getWordLoading.value = false)
  formData.value = {
    ...data,
    uk_speech: tool.attachUrl(data.uk_speech),
    us_speech: tool.attachUrl(data.us_speech),
    word_card: [...DefaultFormData.word_card],
  }
}

function handleAudio(speech: string) {
  if (speech === '') {
    return
  }
  const audio = new Audio(speech)
  audio.play()
  audio.onerror = () => {
    Message.error(audio.error?.message || '播放失败')
  }
}

function query() {
  if (!word.value)
    return
  getWordDict(word.value)
}

// 设置正确单词
function handleWordOk(idx: number) {
  if (!word.value)
    return
  // 先取消所有正确单词
  formData.value.word_card.forEach(card => card.isOk = false)
  formData.value.word_card[idx].word = word.value
  formData.value.word_card[idx].isOk = true
}

async function handleOk() {
  // 必须设置一个正确单词
  if (formData.value.word_card.every(item => item.isOk === false)) {
    Message.error('必须设置一个正确单词')
    return false
  }
  // 3个卡片单词必须不一致
  if (formData.value.word_card.some((item, idx) => formData.value.word_card.some((item2, idx2) => idx !== idx2 && item.word === item2.word))) {
    Message.error('3个卡片单词必须不一致')
    return false
  }
  // 英标读音数据必须有
  if (!formData.value.uk_speech || !formData.value.us_speech) {
    Message.error('英标读音数据必须有')
    return false
  }
  // 填空的顺序打乱
  // formData.value.words.sort(() => Math.random() - 0.5)
  if (isEdit.value) {
    await useApi.play.playWord.update(formData.value.id, formData.value)
    Message.success('修改成功')
  }
  else {
    await useApi.play.playWord.save(formData.value)
    Message.success('保存成功')
  }
  emit('ok')
  return true
}

function handleClose() {
  formData.value = { ...DefaultFormData }
  word.value = ''
  return true
}
defineExpose({ open })
</script>

<template>
  <a-modal v-model:visible="visible" fullscreen title="单词游戏" :on-before-ok="handleOk" :on-before-cancel="handleClose" ok-text="保存关卡">
    <div class="mx-auto w-[1200px] flex justify-center items-center flex-col">
      <div class="flex justify-center items-center">
        <span class="shrink-0">单词:</span>
        <a-input v-model="word" />
        <a-button type="primary" :loading="getWordLoading" @click="query">
          查询
        </a-button>
      </div>
      <div class="mt-10 flex justify-center items-center flex-col">
        <h2 class="text-2xl font-bold">
          {{ formData.word }}
        </h2>
        <div class="mt-10 flex justify-center items-center flex-col space-x-8">
          <div class="flex justify-center items-center space-x-4">
            <span>英</span>
            <span>{{ formData.uk }}</span>
            <div class="i-mdi-volume cursor-pointer text-2xl text-gray-5 active-text-blue-5" @click="handleAudio(formData.uk_speech)" />
          </div>
          <div class="flex justify-center items-center space-x-4">
            <span>美</span>
            <span>{{ formData.us }}</span>
            <div class="i-mdi-volume cursor-pointer text-2xl text-gray-5 active-text-blue-5" @click="handleAudio(formData.us_speech)" />
          </div>
        </div>
        <div class="mt-10">
          <div v-for="(tr, idx) in formData.trs" :key="idx">
            <span v-if="tr.pos">{{ tr.pos }}</span>
            <span>{{ tr.tran }}</span>
          </div>
        </div>
      </div>
      <div class="mt-10 flex justify-center items-center space-x-4">
        <div v-for="(card, index) in formData.word_card" :key="index" class="h-[60px] w-[160px] flex justify-center items-center flex-col rounded-xl bg-gray-100 p-4 space-y-4">
          <a-input v-model="formData.word_card[index].word" :readonly="card.isOk" />
          <a-button :disabled="card.isOk" type="primary" @click="handleWordOk(index)">
            设置为正确单词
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
