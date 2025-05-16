<script setup lang="tsx">
import type { CrmShopCourse, CrmShopItem } from '@/api/crm/crmShop.ts'
import type { ExcelData } from '@cps/excel'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { Message } from '@arco-design/web-vue'
import ImportExcel from '@cps/excel/src/ImportExcel.vue'

defineOptions({ name: 'CrmShopEdit' })

const emit = defineEmits<{
  (e: 'refresh'): void
}>()
const { crmShop } = useApi.crm
const dictStore = useDictStore()
const showModal = ref(false)
const isEdit = ref(false)
const title = computed(() => isEdit.value ? '编辑商品' : '新增商品')

// 触发数据刷新
const emitRefresh = () => emit('refresh')

const defaultForm: Partial<CrmShopItem> = {
  id: undefined,
  shop_name: '',
  category_id: 1,
  price: undefined,
  status: 1,
  description: '',
  created_at: '',
  updated_at: '',
  course: [],
}
// 表单ref和验证规则
const formRef = useTemplateRef('formRef')
const { form, reset, send } = useForm((form) => {
  if (isEdit.value && form.id) {
    return crmShop.update(form.id, { ...form })
  }
  return crmShop.save({ ...form })
}, {
  initialForm: defaultForm,
})

const statusOptions = computed(() => {
  return dictStore.getDict?.data_status.toOption().map(item => ({
    label: String(item.label),
    value: Number(item.value),
  }))
})

// 表单提交
async function handleSubmit(done: (closed: boolean) => void) {
  const err = await formRef.value?.validate()
  if (err) {
    const errMsg = Object.entries(err)[0][1] as { message: string }
    Message.error(errMsg?.message)
    done(false)
    return
  }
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
  if (!form.value.course)
    return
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
function open(record?: CrmShopItem) {
  // 初始化
  isEdit.value = !!record
  if (record) {
    form.value = {
      ...record,
    }
  }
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
          <a-form-item label="商品名称" field="shop_name" :rules="[{ required: true, message: '请输入商品名称' }]">
            <a-input v-model="form.shop_name" placeholder="请输入商品名称" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="商品分类" field="category_id" :rules="[{ required: true, message: '请选择商品分类' }]">
            <a-select v-model="form.category_id" :options="dictStore.getDict?.CRMShopCategory.toOption()" placeholder="请选择商品分类" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="商品金额" field="price" :rules="[{ required: true, message: '请输入商品金额' }]">
            <a-input-number v-model="form.price" placeholder="请输入商品金额" :min="0" :precision="2" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="商品状态" field="status" :rules="[{ required: true, message: '请选择商品状态' }]">
            <a-select v-model="form.status" :options="statusOptions" placeholder="请选择商品状态" />
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-form-item label="商品描述" field="description">
            <a-textarea v-model="form.description" placeholder="请输入商品描述" rows="3" />
          </a-form-item>
        </a-col>
      </a-row>
      <div v-if="form.category_id === 1">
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
          <a-form-item v-if="item" hide-label label="主讲老师" :field="`course[${k}].teacher_name`" no-style :rules="[{ required: true, message: '请输入主讲老师' }]">
            <a-input v-model="item.teacher_name" class="w-120px" placeholder="主讲老师" />
          </a-form-item>
          <a-form-item v-if="item" hide-label label="课程标题" :field="`course[${k}].course_name`" no-style :rules="[{ required: true, message: '请输入课程标题' }]">
            <a-input v-model="item.course_name" class="w-300px" placeholder="请输入课程时间" />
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
