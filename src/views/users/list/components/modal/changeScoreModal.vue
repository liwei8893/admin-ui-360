<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-form ref="formRef" :model="form" auto-label-width>
      <div class="mb-[20px] flex">
        <span class="ml-[15px]">学生姓名</span>
        <span class="ml-[20px]">{{ userInfo?.user_name }}</span>
      </div>
      <div class="mb-[20px] flex">
        <span class="ml-[15px]">学生电话</span>
        <span class="ml-[20px]">{{ userInfo?.mobile }}</span>
      </div>
      <div class="mb-[20px] flex">
        <span class="ml-[15px]">当前积分</span>
        <span class="ml-[20px]">{{ userInfo?.score }}</span>
      </div>
      <a-form-item field="type" label="异动类型">
        <a-radio-group v-model="form.type">
          <a-radio :value="1">
            增加积分
          </a-radio>
          <a-radio :value="0">
            减少积分
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item field="score" :label="scoreLabel">
        <a-input-number v-model="form.score" placeholder="积分" />
      </a-form-item>
      <a-form-item field="remark" label="变更详情" tooltip="注意:详情会显示在学员积分详情里">
        <a-textarea v-model="form.channel" placeholder="变更详情" />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import { Message } from '@arco-design/web-vue'
import type { UserScoreChangeParams } from '@/api/users/score'
import { isMobile } from '@/utils'
import { useApi } from '@/api'
const emit = defineEmits(['ok', 'register'])

const formRef = ref()
const mobile = ref('')
const userName = ref('')
const form: UserScoreChangeParams = reactive<UserScoreChangeParams>({
  type: 1,
  user_id: 0,
  channel: '管理员操作',
  score: 0,
})
const scoreLabel = computed(() => form.type === 1 ? '增加积分' : '减少积分')

const userInfo = ref()
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner(async (data) => {
  setModalProps({ title: '变更积分', width: isMobile ? '100%' : '600px' })
  userInfo.value = data.userInfo

  form.user_id = data.userInfo.id
  mobile.value = data.userInfo.mobile
  userName.value = data.userInfo.user_name
})

const handleOk = async () => {
  if (form.score === 0)
    return Message.info('积分不能为空')
  if (!form.channel)
    return Message.info('详情不能为空')
  const params = {
    user_id: form.user_id,
    type: form.type,
    score: form.score,
    channel: form.channel,
  }
  try {
    changeOkLoading(true)
    await useApi.users.score.change(params)
    Message.success('退费成功!')
    emit('ok')
    closeModal()
  }
  finally {
    changeOkLoading(false)
  }
}
</script>

<style scoped></style>
