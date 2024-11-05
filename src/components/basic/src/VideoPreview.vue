<script lang="ts" setup>
import { isMobile } from '@/utils'
import { BasicModal, useModalInner } from '@cps/modal'

const emit = defineEmits(['success', 'register'])

const videoSrc = ref()
const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  setModalProps({ width: isMobile ? '100%' : '80%' })
  const { url } = data
  videoSrc.value = url
})

async function handleOk() {
  closeModal()
}
</script>

<script lang="ts">
export default {
  name: 'VideoPreview',
}
</script>

<template>
  <BasicModal v-bind="$attrs" title="视频预览" @register="registerModal" @ok="handleOk">
    <div class="aspect-video w-full flex justify-center">
      <video :src="videoSrc" controls />
    </div>
  </BasicModal>
</template>

<style scoped></style>
