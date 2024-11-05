<script lang="ts" setup>
import { useApi } from '@/api'
import { isMobile } from '@/utils'
import { BasicModal, useModalInner } from '@cps/modal'

const emit = defineEmits(['ok', 'register'])

interface IForm {
  type: 1 | 2 | 3
  month: number
  date: string
  renew: number
  money: number
  remark: string
  real_year: number
}

const formRef = ref()
const form = reactive<IForm>({ type: 1, month: 0, date: '', renew: 1, money: 0, remark: '会员续费', real_year: 0 })

const showFormMoney = ref(true)
function handleRenew(renew: string | number | boolean) {
  showFormMoney.value = !!renew
  if (renew)
    form.remark = '会员续费'
  else
    form.remark = '修改有效期'
}

const ids = ref([])
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner(async (data) => {
  setModalProps({ title: '修改有效期', width: isMobile ? '100%' : '600px' })
  ids.value = data.ids
})
async function handleOk() {
  // 指定有效期时,date必填
  if (form.type === 3 && !form.date) {
    formRef.value.setFields({
      date: {
        status: 'error',
        message: '请选择有效期!',
      },
    })
    return
  }
  // 增加减少有效期时,month月数必填
  if (form.type !== 3 && !form.month) {
    formRef.value.setFields({
      day: {
        status: 'error',
        message: '请选择月数!',
      },
    })
    return
  }
  // 选择续费,金额必填
  if (form.renew && !form.money && !form.real_year) {
    formRef.value.setFields({
      money: {
        status: 'error',
        message: '请输入续费金额!',
      },
      real_year: {
        status: 'error',
        message: '请输入真实续费年数!',
      },
    })
    return
  }
  try {
    changeOkLoading(true)
    const { success } = await useApi.orders.order.changeEndDate({ ...form, ids: ids.value })
    if (success) {
      emit('ok')
      closeModal()
    }
  }
  finally {
    changeOkLoading(false)
  }
}
</script>

<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-form ref="formRef" :model="form" auto-label-width>
      <a-form-item field="type" label="类型">
        <a-radio-group v-model="form.type">
          <a-radio :value="1">
            有效期增加
          </a-radio>
          <a-radio :value="2">
            有效期减少
          </a-radio>
          <a-radio :value="3">
            指定有效期
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item v-show="[1, 2].includes(form.type)" field="month" label="时长(月)">
        <a-radio-group v-model="form.month">
          <a-radio :value="1" class="w-[70px]">
            一个月
          </a-radio>
          <a-radio :value="2" class="w-[70px]">
            二个月
          </a-radio>
          <a-radio :value="3" class="w-[70px]">
            三个月
          </a-radio>
          <a-radio :value="6" class="w-[70px]">
            半年
          </a-radio>
          <a-radio :value="12" class="w-[70px]">
            一年
          </a-radio>
          <a-radio :value="18" class="w-[70px]">
            一年半
          </a-radio>
          <a-radio :value="24" class="w-[70px]">
            二年
          </a-radio>
          <a-radio :value="36" class="w-[70px]">
            三年
          </a-radio>
        </a-radio-group>
        <a-input-number v-model="form.month" class="w-[120px]" placeholder="自定义月数" />
      </a-form-item>
      <a-form-item v-show="form.type === 3" field="date" label="有效期">
        <a-date-picker v-model="form.date" placeholder="请选择有效期" />
      </a-form-item>
      <a-form-item field="renew" label="是否续费">
        <a-radio-group v-model="form.renew" @change="handleRenew">
          <a-radio :value="1">
            续费
          </a-radio>
          <a-radio :value="0">
            修改有效期
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item v-show="showFormMoney" field="money" label="金额">
        <a-input-number v-model="form.money" placeholder="续费金额" />
      </a-form-item>
      <a-form-item v-show="showFormMoney" field="real_year" label="实际续费年数">
        <a-input-number v-model="form.real_year" :min="0" :max="3" placeholder="实际续费年数" />
      </a-form-item>
      <a-form-item field="remark" label="备注">
        <a-textarea v-model="form.remark" placeholder="备注" />
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<style scoped></style>
