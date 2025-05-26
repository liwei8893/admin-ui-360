<script setup lang="tsx">
import type { SelectOptionData } from '@arco-design/web-vue'
import type { ExcelData } from '@cps/excel'
import type { CrmShopCourse } from '@/api/crm/crmShop.ts'
import type { ShopOrderItem } from '@/api/crm/crmShopOrder.ts'
import type { UserInfoType } from '@/types/users.ts'
import { Message } from '@arco-design/web-vue'
import ImportExcel from '@cps/excel/src/ImportExcel.vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store' // 假设已导出订单API

const emit = defineEmits<{
  (e: 'refresh'): void
}>()
const userInfo = inject<Ref<UserInfoType>>('userInfo')
const { crmShopOrder, crmShop, crmUserAddress } = useApi.crm
const dictStore = useDictStore()
const showModal = ref(false)
const isEdit = ref(false)
const title = computed(() => isEdit.value ? '编辑订单' : '新增订单')

// 触发数据刷新
const emitRefresh = () => emit('refresh')

const defaultForm: Partial<ShopOrderItem> = {
  id: undefined,
  user_id: userInfo?.value?.id || 0,
  shop_id: undefined,
  order_number: '',
  amount: undefined,
  order_status: 7,
  task_type: 1,
  address_id: undefined,
  logistics_company: '',
  tracking_number: '',
  order_note: '',
  course: [],
}

// 表单ref和验证规则
const formRef = useTemplateRef('formRef')
const { form, reset, send } = useForm((form) => {
  if (isEdit.value && form.id) {
    return crmShopOrder.update(form.id, { ...form })
  }
  return crmShopOrder.save({ ...form })
}, {
  initialForm: defaultForm,
})

const shopOptions = ref<SelectOptionData>()
async function getShopOptions() {
  const { data } = await crmShop.list()
  shopOptions.value = data.map(item => ({
    ...item,
    label: `${item.shop_name}-${item.price}元`,
    value: item.id,
  }))
}
const addressOptions = ref<SelectOptionData>()
async function getAddressOptions() {
  const { data } = await crmUserAddress.list({ user_id: userInfo?.value?.id })
  addressOptions.value = data.map(item => ({
    label: item.province + item.city + item.area + item.detail_address,
    value: item.id,
  }))
}

// 表单提交
async function handleSubmit(done: (closed: boolean) => void) {
  if (!form.value.user_id) {
    Message.error('未选择用户')
    return
  }
  await formRef.value?.validate()
  try {
    await send()
    emitRefresh()
    done(true)
  }
  catch {
    done(false)
  }
}

// 添加行
function addCourseItem() {
  if (!form.value.course) {
    form.value.course = []
  }
  form.value.course.push({ course_name: '', course_time: '', teacher_name: '' })
}

// 删除行
function removeCourseItem(index: number) {
  if (!form.value.course)
    return
  form.value.course.splice(index, 1)
}

function handleExcel(data: ExcelData<CrmShopCourse>[]) {
  const results = data[0]?.results
  form.value.course = results?.map(item => ({
    teacher_name: item['主讲老师'],
    course_name: item['课次名称'],
    course_time: item['上课时间'],
  }))
}

function handleShopChange(idx: number) {
  const item = shopOptions.value?.find((i: any) => i.value === idx)
  if (item && item.course) {
    form.value.course = [...item.course]
  }
}

function open(record?: ShopOrderItem) {
  // 初始化
  isEdit.value = !!record
  if (record) {
    form.value = {
      ...record,
      amount: Number(record.amount),
    }
  }
  getShopOptions()
  getAddressOptions()
  showModal.value = true
}
function handleClose() {
  reset()
}
defineExpose({ open })
</script>

<template>
  <a-modal
    v-model:visible="showModal"
    class="p-4"
    width="880px"
    :title="title"
    :on-before-ok="handleSubmit"
    @close="handleClose"
  >
    <a-form ref="formRef" :model="form" auto-label-width>
      <a-row :gutter="12">
        <a-col :span="12">
          <a-form-item label="商品" field="shop_id" :rules="[{ required: true, message: '请选择商品' }]">
            <a-select v-model="form.shop_id" :options="shopOptions" placeholder="请选择商品" @change="handleShopChange" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="订单金额" field="amount" :rules="[{ required: true, message: '请输入订单金额' }]">
            <a-input-number v-model="form.amount" placeholder="请输入订单金额" :min="0" :precision="2" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="任务类型" field="order_status" :rules="[{ required: true, message: '请选择任务类型' }]">
            <a-select v-model="form.task_type" :options="dictStore.getDict?.CRMTaskType.toOption()" placeholder="请选择订单状态" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="地址" field="address_id">
            <a-select v-model="form.address_id" :options="addressOptions" placeholder="请选择地址" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="物流公司" field="logistics_company">
            <a-input v-model="form.logistics_company" placeholder="请输入物流公司" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="物流单号" field="tracking_number">
            <a-input v-model="form.tracking_number" placeholder="请输入物流单号" />
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-form-item label="订单备注" field="order_note">
            <a-textarea v-model="form.order_note" placeholder="请输入订单备注" rows="3" />
          </a-form-item>
        </a-col>
      </a-row>
      <div>
        <a-divider orientation="center">
          <div class="flex items-center space-x-2">
            <span>设置跟进进度</span>
            <ImportExcel date-format="YYYY-MM-DD HH:mm:ss" @success="handleExcel">
              <a-button size="mini" type="primary">
                <span>导入</span>
                <template #icon>
                  <icon-import />
                </template>
              </a-button>
            </ImportExcel>
            <div>
              <a-button size="mini" type="primary" @click="addCourseItem">
                <span>添加</span>
                <template #icon>
                  <icon-plus />
                </template>
              </a-button>
            </div>
          </div>
        </a-divider>
        <div v-for="(item, k) in form.course" :key="k" class="my-4 flex-center">
          <a-form-item v-if="item" hide-label label="主讲老师" :field="`course[${k}].teacher_name`" no-style :rules="[{ required: true, message: '主讲老师' }]">
            <a-input v-model="item.teacher_name" class="w-120px" placeholder="请输入主讲老师" />
          </a-form-item>
          <a-form-item v-if="item" label="课程标题" :field="`course[${k}].course_name`" no-style hide-label :rules="[{ required: true, message: '请输入课程标题' }]">
            <a-input v-model="item.course_name" class="!w-300px" placeholder="请输入课程时间" />
          </a-form-item>
          <a-form-item v-if="item" hide-label label="课程时间" :field="`course[${k}].course_time`" no-style :rules="[{ required: true, message: '请选择课程时间' }]">
            <a-date-picker
              v-model="item.course_time"
              show-time
              class="!w-350px"
              :time-picker-props="{ defaultValue: '00:00:00' }"
              format="YYYY-MM-DD HH:mm:ss"
              placeholder="请选择课程时间"
            />
          </a-form-item>
          <a-button status="danger" :disabled="!form.course?.length" @click="removeCourseItem(k)">
            <template #icon>
              <icon-close />
            </template>
          </a-button>
        </div>
      </div>
    </a-form>
  </a-modal>
</template>

<style scoped>
</style>
