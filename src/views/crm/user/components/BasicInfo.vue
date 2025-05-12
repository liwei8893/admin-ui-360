<script setup lang="ts">
import type { UserDetailModel } from '@/api/crm/typing.ts'
import type { DictModel } from '@/store/modules/dict.ts'
import type { UserInfoType } from '@/types/users.ts'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import DynamicEdit from '@/views/crm/user/components/DynamicEdit.vue'
import Remark from '@/views/crm/user/components/Remark.vue'
import { Message } from '@arco-design/web-vue'
import { ref } from 'vue'

const { userInfo } = defineProps<{
  userInfo: UserInfoType
}>()
const dictStore = useDictStore()
// 字典
const localDict: Recordable<DictModel[]> = {
  is_active: [
    { id: 1, title: '是', key: '1' },
    { id: 2, title: '否', key: '2' },
  ],
  is_good: [
    { id: 1, title: '好', key: '1' },
    { id: 2, title: '不好', key: '2' },
  ],
}
function initForm(): UserDetailModel {
  return {
    // 客户信息
    customer_name: '', // 客户姓名
    customer_identity: undefined, // 客户身份
    customer_source: undefined, // 客户来源
    customer_level: undefined, // 客户级别
    phone1: '', // 电话1
    phone2: '', // 电话2
    media: undefined, // 媒体
    media_product: undefined, // 媒体产品
    address: '',
    // 孩子信息
    name: '', // 姓名
    excellent_subject: undefined, // 优学科
    poor_subject: undefined, // 差学科
    birthday: undefined, // 生日
    gender: undefined, // 性别
    learning_attitude: undefined, // 学习态度
    age: undefined, // 年龄
    grade: undefined, // 年级
    is_serious: undefined, // 是否认真
    tutoring_class: undefined, // 辅导班
    private_tutor: undefined, // 家教
    personality: undefined, // 性格
    is_living_on_campus: undefined, // 是否住校
    no_call: undefined, // 禁止外呼
  }
}

const expandBasic = ref(true) // 基本信息展开
const expandStudent = ref(false) // 学生信息展开

const expandStudentTag = ref(true) // 学生标签默认展开
const form = ref<UserDetailModel>()
provide('userDetail', form)

const loading = ref(false)
async function getUserInfo() {
  loading.value = true
  const { data } = await useApi.crm.user
    .detail(userInfo.id)
    .finally(() => (loading.value = false))
  if (data?.user_detail) {
    form.value = data.user_detail
  }
  else {
    form.value = initForm()
  }
}
onMounted(() => {
  getUserInfo()
})

async function handleSubmit() {
  const { data } = await useApi.crm.user.saveDetail({
    ...form.value,
    user_id: userInfo.id,
  })
  form.value = { ...data }
  Message.success('保存成功!')
}

defineExpose({
  handleSubmit,
})
</script>

<template>
  <div class="h-full flex flex-col pl-4 space-y-4">
    <a-config-provider size="small">
      <a-spin :loading="loading" class="space-y-4">
        <a-descriptions v-if="form" :column="2" table-layout="fixed">
          <template #title>
            <div class="flex items-center px-10px">
              <div class="mr-10px h-13px w-5px bg-blue-500" />
              <div class="flex">
                <div><b>基本信息</b></div>
                <div class="expend" @click="expandBasic = !expandBasic">
                  {{ expandBasic ? "收缩" : "展开"
                  }}<icon-double-down v-if="!expandBasic" /><icon-double-up
                    v-if="expandBasic"
                  />
                </div>
              </div>
            </div>
          </template>
          <a-descriptions-item v-if="expandBasic" label="客户名称" :span="2">
            <DynamicEdit v-model="form.customer_name" form-key="customer_name">
              <a-input
                v-model="form.customer_name"
                placeholder="请输入客户名称"
                allow-clear
              />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandBasic" label="客户身份" :span="2">
            <DynamicEdit
              v-model="form.customer_identity"
              form-key="customer_identity"
              :dict-data="dictStore.getDict?.CustomerIdentity"
            >
              <a-select
                v-model="form.customer_identity"
                placeholder="请选择客户身份"
                allow-clear
              >
                <a-option
                  v-for="opt in dictStore.getDict?.CustomerIdentity"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandBasic" label="客户来源" :span="2">
            <DynamicEdit
              v-model="form.customer_source"
              form-key="customer_source"
              :dict-data="dictStore.getDict?.CustomerSource"
            >
              <a-select
                v-model="form.customer_source"
                placeholder="请选择客户来源"
                allow-clear
              >
                <a-option
                  v-for="opt in dictStore.getDict?.CustomerSource"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandBasic" label="客户级别" :span="2">
            <DynamicEdit
              v-model="form.customer_level"
              form-key="customer_level"
              :dict-data="dictStore.getDict?.CustomerLevel"
            >
              <a-select
                v-model="form.customer_level"
                placeholder="请选择客户级别"
                allow-clear
              >
                <a-option
                  v-for="opt in dictStore.getDict?.CustomerLevel"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandBasic" label="电话1" :span="2">
            <DynamicEdit v-model="form.phone1" form-key="phone1">
              <a-input
                v-model="form.phone1"
                placeholder="请输入电话1"
                allow-clear
              />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandBasic" label="电话2" :span="2">
            <DynamicEdit v-model="form.phone2" form-key="phone2">
              <a-input
                v-model="form.phone2"
                placeholder="请输入电话2"
                allow-clear
              />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandBasic" label="媒体" :span="2">
            <DynamicEdit v-model="form.media" form-key="media">
              <a-input
                v-model="form.media"
                placeholder="请输入媒体"
                allow-clear
              />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandBasic" label="媒体产品" :span="2">
            <DynamicEdit v-model="form.media_product" form-key="media_product">
              <a-input
                v-model="form.media_product"
                placeholder="请输入媒体产品"
                allow-clear
              />
            </DynamicEdit>
          </a-descriptions-item>
        </a-descriptions>
        <div>
          <div class="flex items-center px-10px">
            <div class="mr-10px h-13px w-5px bg-blue-500" />
            <div class="flex">
              <div><b>学生标签</b></div>
              <div class="expend" @click="expandStudentTag = !expandStudentTag">
                <icon-edit v-if="expandStudentTag" />
                <a-button v-if="!expandStudentTag" @click="expandStudentTag = false">
                  取消
                </a-button>
                <a-button v-if="!expandStudentTag" type="primary">
                  保存
                </a-button>
              </div>
            </div>
          </div>

          <div v-if="expandStudentTag" class="px-20px" style="margin-top:10px;">
            <a-space wrap class="mr-5px">
              <a-tag color="orangered" closable>
                调皮
              </a-tag>
              <a-tag color="orangered" closable>
                聪明
              </a-tag>
            </a-space>
          </div>
          <div v-else class="px-20px" style="margin:15px 0px;">
            <a-input />
          </div>
        </div>
        <a-descriptions v-if="form" table-layout="fixed" :column="2">
          <template #title>
            <div class="flex items-center px-10px">
              <div class="mr-10px h-13px w-5px bg-blue-500" />
              <div class="flex">
                <div><b>学生信息</b></div>
                <div class="expend" @click="expandStudent = !expandStudent">
                  {{ expandStudent ? "收缩" : "展开"
                  }}<icon-double-down v-if="!expandStudent" /><icon-double-up
                    v-if="expandStudent"
                  />
                </div>
              </div>
            </div>
          </template>

          <a-descriptions-item v-if="expandBasic" label="详细地址" :span="2">
            <DynamicEdit v-model="form.address" form-key="address">
              <a-input
                v-model="form.address"
                placeholder="请输入详细地址"
                allow-clear
              />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="孩子姓名" :span="2">
            <DynamicEdit v-model="form.name" form-key="name">
              <a-input v-model="form.name" placeholder="请输入孩子姓名" />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="优学科" :span="2">
            <DynamicEdit
              v-model="form.excellent_subject"
              form-key="excellent_subject"
              :dict-data="dictStore.getDict?.subject"
            >
              <a-select
                v-model="form.excellent_subject"
                placeholder="请选择优学科"
                allow-clear
                multiple
                :max-tag-count="1"
              >
                <a-option
                  v-for="opt in dictStore.getDict?.subject"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="差学科" :span="2">
            <DynamicEdit
              v-model="form.poor_subject"
              form-key="poor_subject"
              :dict-data="dictStore.getDict?.subject"
            >
              <a-select
                v-model="form.poor_subject"
                placeholder="请选择差学科"
                allow-clear
                multiple
                :max-tag-count="1"
              >
                <a-option
                  v-for="opt in dictStore.getDict?.subject"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="生日" :span="2">
            <DynamicEdit v-model="form.birthday" form-key="birthday">
              <a-date-picker v-model="form.birthday" placeholder="请选择生日" />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="性别" :span="2">
            <DynamicEdit
              v-model="form.gender"
              form-key="gender"
              :dict-data="dictStore.getDict?.sex"
            >
              <a-select
                v-model="form.gender"
                placeholder="请选择性别"
                allow-clear
              >
                <a-option
                  v-for="opt in dictStore.getDict?.sex"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="学习态度" :span="2">
            <DynamicEdit
              v-model="form.learning_attitude"
              form-key="learning_attitude"
              :dict-data="localDict.is_good"
            >
              <a-select
                v-model="form.learning_attitude"
                placeholder="请选择学习态度"
                allow-clear
              >
                <a-option
                  v-for="opt in localDict.is_good"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="孩子年龄" :span="2">
            <DynamicEdit
              v-model="form.learning_attitude"
              form-key="learning_attitude"
            >
              <a-input-number
                v-model="form.age"
                mode="button"
                placeholder="请输入孩子年龄"
                allow-clear
              />
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="孩子年级" :span="2">
            <DynamicEdit
              v-model="form.grade"
              form-key="grade"
              :dict-data="dictStore.getDict?.grade"
            >
              <a-select
                v-model="form.grade"
                placeholder="请选择孩子年级"
                allow-clear
              >
                <a-option
                  v-for="opt in dictStore.getDict?.grade"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="是否认真" :span="2">
            <DynamicEdit
              v-model="form.is_serious"
              form-key="is_serious"
              :dict-data="localDict.is_active"
            >
              <a-select
                v-model="form.is_serious"
                placeholder="请选择是否认真"
                allow-clear
              >
                <a-option
                  v-for="opt in localDict.is_active"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="辅导班" :span="2">
            <DynamicEdit
              v-model="form.tutoring_class"
              form-key="tutoring_class"
              :dict-data="localDict.is_active"
            >
              <a-select
                v-model="form.tutoring_class"
                placeholder="请选择辅导班"
                allow-clear
              >
                <a-option
                  v-for="opt in localDict.is_active"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="家教" :span="2">
            <DynamicEdit
              v-model="form.private_tutor"
              form-key="private_tutor"
              :dict-data="localDict.is_active"
            >
              <a-select
                v-model="form.private_tutor"
                placeholder="请选择家教"
                allow-clear
              >
                <a-option
                  v-for="opt in localDict.is_active"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="性格" :span="2">
            <DynamicEdit
              v-model="form.personality"
              form-key="personality"
              :dict-data="localDict.is_good"
            >
              <a-select
                v-model="form.personality"
                placeholder="请选择性格"
                allow-clear
              >
                <a-option
                  v-for="opt in localDict.is_good"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="是否住校" :span="2">
            <DynamicEdit
              v-model="form.is_living_on_campus"
              form-key="is_living_on_campus"
              :dict-data="localDict.is_active"
            >
              <a-select
                v-model="form.is_living_on_campus"
                placeholder="请选择是否住校"
                allow-clear
              >
                <a-option
                  v-for="opt in localDict.is_active"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
          <a-descriptions-item v-if="expandStudent" label="禁止外呼" :span="2">
            <DynamicEdit
              v-model="form.no_call"
              form-key="no_call"
              :dict-data="localDict.is_active"
            >
              <a-select
                v-model="form.no_call"
                placeholder="请选择是否禁止外呼"
                allow-clear
              >
                <a-option
                  v-for="opt in localDict.is_active"
                  :key="opt.id"
                  :value="Number(opt.key)"
                >
                  {{ opt.title }}
                </a-option>
              </a-select>
            </DynamicEdit>
          </a-descriptions-item>
        </a-descriptions>
      </a-spin>
    </a-config-provider>
    <Remark v-if="form" :user-info="userInfo" class="flex-1" />
  </div>
</template>

<style scoped>
::v-deep .arco-descriptions-body {
  padding-left: 20px !important;
}

::v-deep .arco-descriptions-body .arco-descriptions-row {
  height: 30px;
  line-height: 30px;
}

.flex {
  width: 100%;
  display: flex;
  align-items: center;
}
.expend {
  cursor: pointer;
  color: #3b82f6;
  font-size: 13px;
  margin-left: auto;
}
</style>
