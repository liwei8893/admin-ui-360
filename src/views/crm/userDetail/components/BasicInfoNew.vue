<script setup lang="ts">
import type { UserDetailModel } from '@/api/crm/typing.ts'
import type { UserInfoType } from '@/types/users.ts'
import { useApi } from '@/api'
import Remark from '@/views/crm/userDetail/components/Remark.vue'
import { Message } from '@arco-design/web-vue'
import { ref } from 'vue'

const { userInfo } = defineProps<{
  userInfo: UserInfoType
}>()

const editColumnName = ref('')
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
const form = ref<UserDetailModel>(initForm())

async function handleSubmit() {
  const { data } = await useApi.crm.user.saveDetail({
    ...form.value,
    user_id: userInfo.id,
  })
  form.value = { ...data }
  Message.success('保存成功!')
}

// 文本编辑
const textColumn = ref(['customer_name', '', '', '', '', '', ''])

async function getUserInfo() {
  const { data } = await useApi.crm.user.detail(userInfo.id)
  if (data?.user_detail) {
    form.value = data.user_detail
  }
}
onMounted(() => {
  getUserInfo()
})

defineExpose({
  handleSubmit,
})

const data = reactive<any[]>([
  {
    label: '客户名称',
    value: 'user_name',
  },
  {
    label: '客户身份',
    value: 'customer_identity',
  },
  {
    label: '客户来源',
    value: 'customer_source',
  },
  {
    label: '客户级别',
    value: 'customer_level',
  },
  {
    label: '电话1',
    value: 'phone1',
  },
  {
    label: '电话2',
    value: 'phone2',
  },
  {
    label: '媒体',
    value: 'media',
  },
  {
    label: '媒体产品',
    value: 'media_product',
  },
  {
    label: '详细地址',
    value: 'address',
  },
])

const dataStud = reactive<any[]>([
  {
    label: '孩子姓名',
    value: '小张',
  },
  {
    label: '优学科',
    value: '语文',
  },
  {
    label: '差学科',
    value: '数学',
  },
  {
    label: '生日',
    value: '1990-01-01',
  },
  {
    label: '性别',
    value: '女',
  },
  {
    label: '学习态度',
    value: '一般般',
  },
  {
    label: '孩子年龄',
    value: '14',
  },
  {
    label: '孩子年级',
    value: '7年级',
  },
  {
    label: '是否认真',
    value: '是',
  },
  {
    label: '辅导班',
    value: '是',
  },
  {
    label: '家教',
    value: '是',
  },
  {
    label: '性格',
    value: '内向',
  },
  {
    label: '是否住校',
    value: '是',
  },
  {
    label: '禁止外呼',
    value: '是',
  },
])
</script>

<template>
  <div>
    <a-descriptions :column="2" size="small" bordered>
      <template #title>
        <div class="flex items-center px-10px">
          <div class="mr-5px h-13px w-5px bg-blue-500" />
          <div>基本信息</div>
        </div>
      </template>

      <a-descriptions-item
        v-for="(item, k) in data"
        :key="k"
        :label="item.label"
      >
        <div>
          <div v-if="editColumnName !== item.value">
            {{ userInfo[item.value] || "--" }}
            <icon-edit class="icon-edit" @click="editColumnName = item.value" />
          </div>
          <div v-else class="flex items-center px-10px">
            <a-input
              v-if="textColumn.includes(item.value)"
              v-model="userInfo[item.value]"
              style="width: 100%"
              placeholder=""
              allow-clear
            />
             &nbsp;
            <icon-check-circle :style="{ fontSize: '24px' }" />
            &nbsp;
            <icon-close-circle :style="{ fontSize: '24px' }" />
          </div>
        </div>
      </a-descriptions-item>
    </a-descriptions>
    <br>
    <a-descriptions size="small" bordered>
      <template #title>
        <div class="flex items-center px-10px">
          <div class="mr-5px h-13px w-5px bg-blue-500" />
          <div>学生信息</div>
        </div>
      </template>
      <a-descriptions-item
        v-for="item in dataStud"
        :key="item.name"
        :label="item.label"
      >
        <div>
          <div v-if="editColumnName !== item.value">
            {{ userInfo[item.value] || "--" }}
            <icon-edit class="cursor-pointer opacity-10 hover:opacity-100" @click="editColumnName = item.value" />
          </div>
          <div v-else class="flex items-center px-10px">
            <a-input
              v-if="textColumn.includes(item.value)"
              v-model="userInfo[item.value]"
              style="width: 100%"
              placeholder="请输入"
              allow-clear
            />
            &nbsp;
            <icon-check-circle :style="{ fontSize: '24px' }" />
            &nbsp;
            <icon-close-circle :style="{ fontSize: '24px' }" />
          </div>
        </div>
      </a-descriptions-item>
    </a-descriptions>
    <Remark :user-info="userInfo" />
  </div>
</template>

<style scoped>
.icon-edit {
  cursor: pointer;
  opacity: 0.1;
}
.icon-edit:hover {
  opacity: 1;
}
</style>
