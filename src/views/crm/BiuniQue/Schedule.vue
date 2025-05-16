<script setup lang="tsx">
import type { CrmShopOrderGetListParams } from "@/api/crm/crmShopOrder.ts";
import type { UserInfoType } from "@/types/users.ts";
import type { TableColumnData } from "@arco-design/web-vue";
import { useApi } from "@/api";

defineOptions({ name: "Schedule" });
 
const { crmShopOrder } = useApi.crm;
const dictStore = useDictStore();

const initForm: CrmShopOrderGetListParams = {
  user_id: '',
  withAddress: true,
  withShop: true,
  withAdmin: true,
  page: 1,
  pageSize: 10,
  orderBy: ["id"],
  orderType: ["desc"],
};
const { form, reset } = useForm((form) => crmShopOrder.getList(form), {
  initialForm: initForm,
});
const { data, page, total, send } = usePagination(
  (page, pageSize) =>
    crmShopOrder.getList({
      ...form.value,
      page,
      pageSize,
    }),
  {
    initialData: {
      items: [],
      data: {
        pageInfo: {
          total: 0,
        },
      },
    },
    total: (response) => response.data.pageInfo.total,
    data: (response) => response.data.items,
    initialPage: 1,
    initialPageSize: 10,
  }
);
function handleReset() {
  reset();
  send();
}
const columns: TableColumnData[] = [
  {
    title: "上课方式",
    dataIndex: "shop.shop_name",
  },
  {
    title: "年级",
    dataIndex: "order_number",
    width: 160,
  },
   {
    title: "班级",
    dataIndex: "order_number",
    width: 160,
  },
  {
    title: "教师姓名",
    dataIndex: "amount",
  },
  {
    title: "课程名称",
    dataIndex: "amount",
  },

  {
    title: "上课时间",
    dataIndex: "order_note",
  },
  {
    title: "确认状态",
    dataIndex: "order_note",
  },

  {
    title: "创建时间",
    dataIndex: "created_at",
  },
];
const editRef = useTemplateRef("editRef");
function handleAdd() {
  editRef.value?.open();
}
function handleEdit(record: any) {
  editRef.value?.open(record);
}
</script>

<template>
  <div class="p-4">
    <!-- 查询条件 -->
    <div>
      <a-form direction="inline" auto-label-width :model="form">
        <a-row :gutter="12">
          <a-col :span="8">
            <a-form-item field="name" label="排课日期">
              <a-range-picker
                v-model="form.created_at"
               
                :time-picker-props="{ defaultValue: ['00:00:00', '09:09:06'] }"
                format="YYYY-MM-DD"
              />
            </a-form-item>
          </a-col>
          <a-col :span="10">
            <a-button @click="handleReset">
              清空
              <template #icon>
                <icon-delete />
              </template>
            </a-button>
            <a-button type="primary" @click="send()">
              查询
              <template #icon>
                <icon-search />
              </template>
            </a-button>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <!-- 表格 -->
    <div class="border-b-8 border-#f8f8f8 pb-8">
      <a-table
        :columns="columns"
        :data="data"
        :bordered="{ wrapper: true, cell: true }"
        :virtual-list-props="{ height: 200 }"
        :pagination="{ current: page, total }"
      />
    </div>
  </div>
</template>

<style scoped>
</style>
