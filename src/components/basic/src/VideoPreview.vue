<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="视频预览" @ok="handleOk">
    <div class="w-full flex justify-center">
      <video :src="videoSrc" controls></video>
    </div>
  </BasicModal>
</template>

<script lang="ts">
export default {
  name: 'VideoPreview',
}
</script>
<script lang="ts" setup>
import { useModalInner } from '@cps/modal'
import { isMobile } from '@/utils'
import { ref } from 'vue'

const videoSrc = ref()
const emit = defineEmits(['success', 'register'])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async data => {
  setModalProps({ width: isMobile ? '100%' : '80%' })
  const { url } = data
  videoSrc.value = url
})

const handleOk = async () => {
  closeModal()
}
</script>
<style scoped></style>
