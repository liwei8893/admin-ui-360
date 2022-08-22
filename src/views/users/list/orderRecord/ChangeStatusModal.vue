<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-form :model="form" auto-label-width ref="formRef">
      <div class="flex mb-[20px]">
        <span class="ml-[15px]">学生姓名</span>
        <span class="ml-[20px]">{{ userInfo?.user_name }}</span>
      </div>
      <div class="flex mb-[20px]">
        <span class="ml-[15px]">学生电话</span>
        <span class="ml-[20px]">{{ userInfo?.mobile }}</span>
      </div>
      <div class="flex mb-[20px]">
        <span class="ml-[15px]">课程名称</span>
        <span class="ml-[20px]">{{ courseInfo?.shop_name }}</span>
      </div>
      <a-form-item field="type" label="异动类型">
        <a-radio-group v-model="form.type">
          <a-radio :value="1">退费</a-radio>
          <a-radio :value="2">转班</a-radio>
          <a-radio :value="3">转人</a-radio>
        </a-radio-group>
      </a-form-item>
      <!--   退费   -->
      <a-form-item field="money" label="金额" v-show="form.type === 1">
        <a-input-number v-model="form.money" placeholder="续费金额" />
      </a-form-item>
      <a-form-item field="remark" label="备注" v-show="form.type === 1">
        <a-textarea v-model="form.remark" placeholder="备注" />
      </a-form-item>
      <!--   转班   -->
      <!--   转人   -->
      <a-form-item field="money" label="转入手机号" v-show="form.type === 3">
        <a-input v-model="form.transferMobile" placeholder="转入手机号" />
        <a-button type="primary" @click="onSearchTransferMobile">查询</a-button>
      </a-form-item>
      <div class="flex mb-[20px]" v-show="form.type === 3">
        <span>转入学生名</span>
        <span class="ml-[20px]">{{ form.transferUserName }}</span>
      </div>
    </a-form>
  </BasicModal>
</template>

<script lang="ts">
export default {
  name: 'ChangeStatusModal',
}
</script>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import { reactive, ref } from 'vue'
import { isMobile } from '@/utils'
import { useApi } from '@/api'
import { Message } from '@arco-design/web-vue'

const formRef = ref()
const form = reactive({
  type: 1,
  user_name: '',
  mobile: '',
  shop_name: '',
  remark: '退费',
  money: 0,
  transferMobile: '',
  transferUserName: '',
  transferUserId: '',
})

const onSearchTransferMobile = async () => {
  const res = await useApi.users.user.readByMobile(form.transferMobile)
  form.transferUserName = res?.data?.user_name
  form.transferUserId = res?.data?.id
}

const userInfo = ref()
const courseInfo = ref()
const emit = defineEmits(['ok', 'register'])
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner(async data => {
  setModalProps({ title: '异动', width: isMobile ? '100%' : '600px' })
  console.log(data)
  userInfo.value = data.userInfo
  courseInfo.value = data.courseInfo

  form.user_name = data.userInfo.user_name
  form.mobile = data.userInfo.mobile
  form.shop_name = data.courseInfo.shop_name
})

const handleOk = async () => {
  // 退费
  if (form.type === 1) {
    const params = { orderId: courseInfo.value.id, userId: userInfo.value.id, money: form.money, remark: form.remark }
    await useApi.orders.order.changeOrderToRefund(params)
    Message.success('退费成功!')
  }
  // 转班
  if (form.type === 2) {
    const params = { oldUserId: userInfo.value.id, newUserId: form.transferUserId, orderId: courseInfo.value.id }
    await useApi.orders.order.changeOrderToCourse(params)
    Message.success('转班成功!')
  }
  // 转人
  if (form.type === 3) {
    const params = { oldUserId: userInfo.value.id, newUserId: form.transferUserId, orderId: courseInfo.value.id }
    await useApi.orders.order.changeOrderToUser(params)
    Message.success('转人成功!')
  }
  emit('ok')
  closeModal()
}
</script>

<style scoped></style>
