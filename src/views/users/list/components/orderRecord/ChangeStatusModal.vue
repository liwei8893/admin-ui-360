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
        <span class="ml-[15px]">课程名称</span>
        <span class="ml-[20px]">{{ courseInfo?.shop_name }}</span>
      </div>
      <a-form-item field="type" label="异动类型">
        <a-radio-group v-model="form.type">
          <a-radio v-if="courseInfo?.status === '1'" :value="5">
            暂停
          </a-radio>
          <a-radio v-if="courseInfo?.status === '0'" :value="6">
            取消暂停
          </a-radio>
          <a-radio v-if="courseInfo?.status === '1'" :value="1">
            退费
          </a-radio>
          <a-radio v-if="courseInfo?.status === '2'" :value="4">
            取消退费
          </a-radio>
          <!--          <a-radio :value="2"> -->
          <!--            转班 -->
          <!--          </a-radio> -->
          <a-radio :value="3">
            转人
          </a-radio>
          <a-radio v-auth="['order:delete']" :value="7">
            删除订单
          </a-radio>
          <a-radio v-auth="['order:editOrder']" :value="8">
            编辑
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <!--   退费   -->
      <a-form-item v-show="form.type === 1" field="money" label="金额">
        <a-input-number v-model="form.money" placeholder="续费金额" />
      </a-form-item>
      <a-form-item v-show="form.type === 1" field="remark" label="备注">
        <a-textarea v-model="form.remark" placeholder="备注" />
      </a-form-item>
      <!--   转班   -->
      <!--   转人   -->
      <a-form-item v-show="form.type === 3" field="money" label="转入手机号">
        <a-input v-model="form.transferMobile" placeholder="转入手机号" />
        <a-button type="primary" @click="onSearchTransferMobile()">
          查询
        </a-button>
      </a-form-item>
      <div v-show="form.type === 3" class="mb-[20px] flex">
        <span>转入学生名</span>
        <span class="ml-[20px]">{{ form.transferUserName }}</span>
      </div>
      <div v-show="form.type === 8">
        <a-form-item label="付款金额">
          <a-input-number v-model="form.actual_price" />
        </a-form-item>
        <a-form-item label="报名年数">
          <a-input-number v-model="form.real_year" />
        </a-form-item>
      </div>
    </a-form>
  </BasicModal>
</template>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import { Message } from '@arco-design/web-vue'
import { isMobile } from '@/utils'
import { useApi } from '@/api'
const emit = defineEmits(['ok', 'register'])

const formRef = ref()
const form: {
  type: number
  user_name: string
  mobile: string
  shop_name: string
  remark: string
  money: number
  actual_price: number
  real_year: number
  transferMobile: string
  transferUserName: string
  transferUserId: string
} = reactive({
  type: 0,
  user_name: '',
  mobile: '',
  shop_name: '',
  remark: '退费',
  money: 0,
  actual_price: 0,
  real_year: 0,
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
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner(async (data) => {
  setModalProps({ title: '异动', width: isMobile ? '100%' : '600px' })
  userInfo.value = data.userInfo
  courseInfo.value = data.courseInfo

  form.user_name = data.userInfo.user_name
  form.mobile = data.userInfo.mobile
  form.shop_name = data.courseInfo.shop_name

  form.real_year = data.courseInfo.real_year
  form.actual_price = +data.courseInfo.actual_price
})

const handleOk = async () => {
  try {
    changeOkLoading(true)
    // 退费
    if (form.type === 1) {
      const params = {
        orderId: courseInfo.value.id,
        userId: userInfo.value.id,
        money: form.money,
        remark: form.remark,
      }
      await useApi.orders.order.changeOrderToRefund(params)
      Message.success('退费成功!')
    }
    // 转班
    if (form.type === 2) {
      const params = {
        oldUserId: userInfo.value.id,
        newUserId: form.transferUserId,
        orderId: courseInfo.value.id,
      }
      await useApi.orders.order.changeOrderToCourse(params)
      Message.success('转班成功!')
    }
    // 转人
    if (form.type === 3) {
      const params = {
        oldUserId: userInfo.value.id,
        newUserId: form.transferUserId,
        orderId: courseInfo.value.id,
      }
      await useApi.orders.order.changeOrderToUser(params)
      Message.success('转人成功!')
    }
    if (form.type === 4) {
      const params = { orderId: courseInfo.value.id }
      await useApi.orders.order.changeOrderToNormal(params)
      Message.success('取消退费成功!')
    }
    if (form.type === 5) {
      const params = { orderId: courseInfo.value.id }
      await useApi.orders.order.changeOrderToPause(params)
      Message.success('暂停成功!')
    }
    if (form.type === 6) {
      const params = { orderId: courseInfo.value.id }
      await useApi.orders.order.changeOrderToNormal(params)
      Message.success('取消暂停成功,暂停时间已补上请确认!')
    }
    if (form.type === 7) {
      const params = { orderId: courseInfo.value.id }
      await useApi.orders.order.changeOrderToDelete(params)
      Message.success('订单已删除成功!')
    }
    if (form.type === 8) {
      const params = { orderId: courseInfo.value.id, actual_price: form.actual_price, real_year: form.real_year }
      await useApi.orders.order.editOrder(params)
      Message.success('编辑成功!')
    }
    emit('ok')
    closeModal()
  }
  finally {
    changeOkLoading(false)
  }
}
</script>

<style scoped></style>
