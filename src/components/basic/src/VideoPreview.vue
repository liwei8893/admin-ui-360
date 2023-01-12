<template>
  <BasicModal v-bind="$attrs" title="视频预览" @register="registerModal" @ok="handleOk">
    <div class="flex aspect-video w-full justify-center">
      <video :src="videoSrc" controls />
    </div>
  </BasicModal>
</template>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import { isMobile } from '@/utils'
const emit = defineEmits(['success', 'register'])

const videoSrc = ref()
const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  setModalProps({ width: isMobile ? '100%' : '80%' })
  const { url } = data
  videoSrc.value = url
})

const handleOk = async () => {
  closeModal()
}
</script>

<script lang="ts">
export default {
  name: 'VideoPreview',
}
</script>

<style scoped></style>
