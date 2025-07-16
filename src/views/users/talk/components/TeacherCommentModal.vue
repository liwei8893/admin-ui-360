<script setup lang="ts">
import { Message } from '@arco-design/web-vue'
import { useApi } from '@/api'

const showModal = ref(false)
const data = ref<Recordable>({})
function openModel(record: Recordable) {
  data.value = record
  showModal.value = true
}

async function onOk(done: (closed: boolean) => void) {
  try {
    await useApi.course.talk.update(data.value.id, { teacher_comment: data.value.teacher_comment })
    Message.success('操作成功')
    done(true)
  }
  catch {
    done(false)
  }
}
defineExpose({ openModel })
</script>

<template>
  <a-modal v-model:visible="showModal" title="点评" width="1000px" :mask-closable="false" :on-before-ok="onOk">
    <MaEditor v-model="data.teacher_comment" />
  </a-modal>
</template>

<style scoped>

</style>
