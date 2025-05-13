<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import MaCrud from '@cps/ma-crud/index.vue'

defineOptions({ name: 'crm:shopOrder' })

const { crmShopOrder } = useApi.crm
const crudRef = ref<InstanceType<typeof MaCrud>>()

const reportId=ref(0);//当前选中的报表类型
//报表类型
const reportList=ref([
  {
  title:'总个人统计',
  id:1,
},  {
  title:'总小组统计',
  id:2,
},
  {
  title:'总区统计',
  id:3,
}
])

const serachForm=ref({});//查询条件

function reportClick(item)
{
 reportId.value=item.id;
//查询表格
}
 
const columns = reactive<BasicColumn[]>([
  {
    title: '平台',
    dataIndex: 'id',
    
  },
  {
    title: '区',
    dataIndex: 'shop.shop_name',
   
  },
  {
    title: '组',
    dataIndex: 'order_number',
    
  },
  {
    title: '员工',
    dataIndex: 'amount',
   
  },
  {
    title: '任务类型',
    dataIndex: 'order_status',
    
  },
  {
    title: '任务数量',
    dataIndex: 'order_type',
  },
    {
    title: '已处理数量',
    dataIndex: 'order_type',
  },
    {
    title: '未处理数量',
    dataIndex: 'order_type',
  },
  {
    title: '下单数',
    dataIndex: 'order_type',
  },
    {
    title: '下单金额',
    dataIndex: 'order_type',
  },
   {
    title: '通过单',
    dataIndex: 'order_type',
  },
    {
    title: '通过金额',
    dataIndex: 'order_type',
  },
 
  {
    title: '下单率',
    dataIndex: 'address_id',
     
  },
  
])
</script>

<template>
  <div class="ma-content-block">
    <a-row>
      <a-col :span="3">
        <a-card
          class="box-card"
          title="统计维度"
          style="margin-right: 15px; height: calc(100vh - 125px)"
        >
          <div class="text item">
            <div
              class="report-line"
              :key="k"
              v-for="(item, k) in reportList"
              @click="reportClick(item, k)"
              :class="reportId == item.id ? 'active' : ''"
            >
              {{ item.title }}
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :span="21">
        <a-card class="box-card" style="height: calc(100vh - 115px)">
          <a-form layout="horizontal" auto-label-width class="form-body">
            <a-row>
              <a-col :span="8">
                <a-form-item field="name" label="统计时间(截止)">
                  <a-range-picker style="" format="YYYY-MM-DD" />
                </a-form-item>
              </a-col>

              <a-col :span="5">
                <a-form-item field="name" tooltip="" label="订单状态">
                  <a-input></a-input>
                </a-form-item>
              </a-col>
              <a-col :span="5">
                <a-form-item field="name" tooltip="" label="任务类型">
                  <a-input></a-input>
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <a-form-item field="name" tooltip="" label="产品">
                  <a-input></a-input>
                </a-form-item>
              </a-col>
            </a-row>
            <a-row>
              <a-col :span="8">
                <a-form-item field="name" label="货款(区间)">
                  <a-input-number
                    :style="{ width: '49%' }"
                    placeholder="订单金额大于"
                  />
                  <a-input-number
                    :style="{ width: '49%' }"
                    placeholder="订单金额小于"
                  />
                </a-form-item>
              </a-col>
              <a-col :span="5">
                <a-form-item field="name" tooltip="" label="区">
                  <a-input></a-input>
                </a-form-item>
              </a-col>
              <a-col :span="5">
                <a-form-item field="name" tooltip="" label="平台">
                  <a-input></a-input>
                </a-form-item>
              </a-col>
              <a-col :span="6">
                <div class="flex-right">
                  <a-button
                    >清空&nbsp;
                    <template #icon>
                      <icon-delete />
                    </template>
                  </a-button>
                  <a-button type="primary">
                    <template #icon>
                      <icon-search />
                    </template>
                    查询</a-button
                  >
                  <a-button type="">
                    <template #icon>
                      <icon-export />
                    </template>
                    导出</a-button
                  >
                </div>
              </a-col>
            </a-row>
          </a-form>
          <!-- <MaCrud ref="crudRef" :crud="crud" :columns="columns" /> -->

          <!--表格 -->
          <br />
          <a-table :columns="columns" :data="data" />
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>
<style scoped>
.report-line {
  color: #646566;
  cursor: pointer;
  height: 45px;
  line-height: 45px;
  border-bottom: 1px solid #f8f8f8;
}
.report-line:hover {
  color: rgb(var(--primary-6));
}
.active {
  color: rgb(var(--primary-6));
}

.form-body {
  border-bottom: 1px solid #eee;
}
.flex-right {
  display: flex;
  justify-content: end;
}
</style>
