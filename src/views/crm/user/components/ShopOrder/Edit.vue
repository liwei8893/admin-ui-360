<script setup lang="tsx">
import type { ShopOrderItem } from '@/api/crm/crmShopOrder.ts'
import type { UserInfoType } from '@/types/users.ts'
import type { SelectOptionData } from '@arco-design/web-vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store' // 假设已导出订单API
import { Message } from '@arco-design/web-vue'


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
  order_type: 1,
  address_id: undefined,
  logistics_company: '',
  tracking_number: '',
  order_note: '',
}

const stepList=ref();//进度集合
// 表单ref和验证规则
const formRef = useTemplateRef('formRef')
const form = ref<Partial<ShopOrderItem>>({ ...defaultForm })

const shopOptions = ref<SelectOptionData>()
async function getShopOptions() {
  const { data } = await crmShop.list()
  shopOptions.value = data.map((item: any) => ({
    label: item.shop_name,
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
  console.log(form)
  try {
    if (isEdit.value) {
      await crmShopOrder.update(form.value.id, { ...form.value })
    }
    else {
      await crmShopOrder.save({ ...form.value })
    }
    emitRefresh()
    done(true)
  }
  catch {
    done(false)
  }
}

//添加行
function addLine()
{
 stepList.value.push({title:'',ts:'',id:new Date().getTime()});
}

//删除行
function delLine(index)
{
 stepList.value.splice(index,1);
}

// 订单类型选项（与index.vue保持一致）
const orderTypeOptions = [
  { label: '虚拟订单', value: 1 },
  { label: '实体订单', value: 2 },
]

function open(record?: ShopOrderItem) {

  //初始化
  isEdit.value = !!record
  if (record) {
    form.value = {
      ...record,
    }
  }else
  {
    
    stepList.value=[{title:'',ts:'',id:new Date().getTime()}];
  }
  getShopOptions()
  getAddressOptions()
  showModal.value = true
}
function handleClose() {
  form.value = { ...defaultForm }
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
    <a-form ref="formRef" :model="form" label-width="120px">
      <a-row>
        <a-col :span="12">
          <a-form-item
            label="商品"
            field="shop_id"
            :rules="[{ required: true, message: '请选择商品' }]"
          >
            <a-select
              v-model="form.shop_id"
              :options="shopOptions"
              placeholder="请选择商品"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item
            label="订单金额"
            field="amount"
            :rules="[{ required: true, message: '请输入订单金额' }]"
          >
            <a-input-number
              v-model="form.amount"
              placeholder="请输入订单金额"
              :min="0"
              :precision="2"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="订单状态" field="order_status">
            <a-select
              v-model="form.order_status"
              :options="dictStore.getDict?.CRMOrderStatus.toOption()"
              placeholder="请选择订单状态"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="订单类型" field="order_type">
            <a-select
              v-model="form.order_type"
              :options="orderTypeOptions"
              placeholder="请选择订单类型"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="地址" field="address_id">
            <a-select
              v-model="form.address_id"
              :options="addressOptions"
              placeholder="请选择地址"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="物流公司" field="logistics_company">
            <a-input
              v-model="form.logistics_company"
              placeholder="请输入物流公司"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="物流单号" field="tracking_number">
            <a-input
              v-model="form.tracking_number"
              placeholder="请输入物流单号"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="订单备注" field="order_note">
            <a-textarea
              v-model="form.order_note"
              placeholder="请输入订单备注"
              rows="3"
            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
    <a-divider orientation="center"
      >设置跟进进度 &nbsp;
      <a-button size="mini" type="primary"
        >导入

        <template #icon>
          <icon-import />
        </template> </a-button
    ></a-divider>
    <div>
      <div class="flexcenter" :key="item.id" v-for="(item, k) in stepList">
        <a-input-group>
          <a-input :style="{ width: '300px' }" placeholder="标题" />
          <a-date-picker
            style="width: 350px"
            show-time
            :time-picker-props="{ defaultValue: '09:09:06' }"
            format="YYYY-MM-DD HH:mm:ss"
          />

          <a-popconfirm content="确认删除?" @ok="delLine(k)">
            <a-button status="danger" :disabled="stepList.length <= 1">
              <template #icon>
                <icon-close />
              </template>
            </a-button>
          </a-popconfirm>

          <a-button type="primary" @click="addLine">
            <template #icon>
              <icon-plus />
            </template>
          </a-button>
        </a-input-group>
      </div>
    </div>
  </a-modal>
</template>
<style scoped>
.flexcenter {
  display: flex;
  justify-content: center;
  margin: 15px 0px;
}
</style>