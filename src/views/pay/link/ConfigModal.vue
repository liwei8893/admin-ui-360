<script setup lang="ts">
import type { PayLink } from '@/api/pay/typing.ts'
import { useApi } from '@/api'
import BasicConfig from '@/views/pay/link/BasicConfig.vue'
import MobileView from '@/views/pay/link/MobileView.vue'
import ViewConfig from '@/views/pay/link/ViewConfig.vue'

const emit = defineEmits<{
  (e: 'success'): void
}>()

const showModal = ref(false)
const isEdit = ref(false)

function defaultForm(): Partial<PayLink> {
  return {
    image: [],
    view_config: {
      countdown: 600,
      btnColor: '#fa2e30',
      btnAlign: 'right',
      btnText: '立即购买',
      showMobile: true,
      showGrade: false,
      showUserName: false,
      showSmsCode: false,
      showProtocol: true,
      grade: [],
    },
  }
}
const form = ref(defaultForm())
const curData = ref()

const { payLink } = useApi.pay
async function handleOk(done: (closed: boolean) => void) {
  const jsonForm = JSON.stringify(form.value)
  try {
    await payLink.update(curData.value.id, { view_config: jsonForm })
    emit('success')
    showModal.value = false
    done(true)
  }
  catch {
    done(false)
  }
}

function open(data?: Recordable) {
  isEdit.value = !!data
  showModal.value = true
  if (data) {
    curData.value = data
    form.value = { ...form.value, ...JSON.parse(data.view_config) }
  }
  else {
    form.value = defaultForm()
  }
}
function handleClose() {
  form.value = defaultForm()
}
defineExpose({
  open,
})
</script>

<template>
  <a-modal v-model:visible="showModal" v-bind="$attrs" fullscreen title="配置链接" :on-before-ok="handleOk" @close="handleClose">
    <div class="flex space-x-8">
      <div class="w-1000px flex justify-between">
        <div class="w-500px">
          <a-divider orientation="left">
            基础配置
          </a-divider>
          <BasicConfig v-model:form="form" />
          <a-divider orientation="left">
            课程配置
          </a-divider>
        </div>
        <div class="w-450px">
          <a-divider orientation="left">
            界面配置
          </a-divider>
          <ViewConfig v-if="form.view_config" v-model:form="form.view_config" />
        </div>
      </div>
      <div class="flex-1">
        <a-divider orientation="left">
          预览
        </a-divider>
        <div class="w-full flex-center">
          <MobileView v-model:form="form" />
        </div>
      </div>
    </div>
  </a-modal>
</template>

<style scoped>

</style>
