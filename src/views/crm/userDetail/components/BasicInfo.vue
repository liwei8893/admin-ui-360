<script setup lang="ts">
import type { UserDetailModel, UserWithDetail } from "@/api/crm/typing.ts";
import { useApi } from "@/api";
import { useDictStore } from "@/store";
import Remark from "@/views/crm/userDetail/components/Remark.vue";
import { Message } from "@arco-design/web-vue";
import { ref } from "vue";

const { userInfo } = defineProps<{
  userInfo: UserWithDetail;
}>();

const dictStore = useDictStore();

const formRef = useTemplateRef("formRef");
function initForm(): UserDetailModel {
  return {
    // 客户信息
    customer_name: "", // 客户姓名
    customer_identity: undefined, // 客户身份
    customer_source: undefined, // 客户来源
    customer_level: undefined, // 客户级别
    phone1: "", // 电话1
    phone2: "", // 电话2
    media: undefined, // 媒体
    media_product: undefined, // 媒体产品
    address: "",
    // 孩子信息
    name: "", // 姓名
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
  };
}
const form = ref<UserDetailModel>(initForm());

// 字典
const localDict = {
  is_active: [
    { id: 1, title: "是", key: 1 },
    { id: 2, title: "否", key: 2 },
  ],
};
async function handleSubmit() {
  const { data } = await useApi.crm.user.saveDetail({
    ...form.value,
    user_id: userInfo.id,
  });
  form.value = { ...data };
  Message.success("保存成功!");
}

onMounted(() => {
  if (userInfo.user_detail) {
    form.value = { ...userInfo.user_detail };
  }
});

defineExpose({
  handleSubmit,
});
</script>

<template>
  <a-form ref="formRef" :model="form" size="small">
    <a-row :gutter="[24, 24]">
      <a-col :span="12">
        <a-form-item label="客户姓名">
          <a-input
           style="width:100%;"
            v-model="form.customer_name"
            placeholder="请输入客户姓名"
            allow-clear
          />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="客户身份">
          <a-select
         
            v-model="form.customer_identity"
            placeholder="请选择客户身份"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row>
      <a-col :span="12">
        <a-form-item label="客户来源">
          <a-select
            v-model="form.customer_source"
            placeholder="请选择客户来源"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="客户级别">
          <a-select
            v-model="form.customer_level"
            placeholder="请选择客户级别"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row :gutter="[24, 24]">
      <a-col :span="12">
        <a-form-item label="电话1">
          <a-input v-model="form.phone1" placeholder="请输入电话1" />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="电话2">
          <a-input v-model="form.phone2" placeholder="请输入电话2" />
        </a-form-item>
      </a-col>
    </a-row>
    <a-row :gutter="[24, 24]">
      <a-col :span="12">
        <a-form-item label="媒体">
          <a-select v-model="form.media" placeholder="请选择媒体" allow-clear>
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="媒体产品">
          <a-select
            v-model="form.media_product"
            placeholder="请选择媒体产品"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row>
      <a-col :span="12">
        <a-form-item label="详细地址">
          <a-input v-model="form.address" placeholder="请输入详细地址" />
        </a-form-item>
      </a-col>
    </a-row>
    <a-divider> 小孩信息 </a-divider>
    <a-row :gutter="[24, 24]">
      <a-col :span="12">
        <a-form-item label="孩子姓名">
          <a-input v-model="form.name" placeholder="请输入孩子姓名" />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="优学科">
          <a-select
            v-model="form.excellent_subject"
            placeholder="请选择优学科"
            allow-clear
            multiple
            :max-tag-count="4"
          >
            <a-option
              v-for="opt in dictStore.getDict?.subject"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row>
      <a-col :span="12">
        <a-form-item label="差学科">
          <a-select
            v-model="form.poor_subject"
            placeholder="请选择差学科"
            allow-clear
            multiple
            :max-tag-count="4"
          >
            <a-option
              v-for="opt in dictStore.getDict?.subject"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
       <a-col :span="12">
        <a-form-item label="生日">
          <a-date-picker
            v-model="form.birthday"
            style="width: 100%"
            placeholder="请选择生日"
          />
        </a-form-item>
      </a-col>
    </a-row>
    <a-row :gutter="[24, 24]">
     
      <a-col :span="12">
        <a-form-item label="性别">
          <a-select v-model="form.gender" placeholder="请选择性别" allow-clear>
            <a-option
              v-for="opt in dictStore.getDict?.sex"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="学习态度">
          <a-select
            v-model="form.learning_attitude"
            placeholder="请选择学习态度"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row :gutter="[24, 24]">
      <a-col :span="12">
        <a-form-item label="孩子年龄">
          <a-input-number
            v-model="form.age"
            mode="button"
            placeholder="请输入孩子年龄"
            allow-clear
          />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="孩子年级">
          <a-select
            v-model="form.grade"
            placeholder="请选择孩子年级"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row>
      <a-col :span="12">
        <a-form-item label="是否认真">
          <a-select
            v-model="form.is_serious"
            placeholder="请选择是否认真"
            allow-clear
          >
            <a-option
              v-for="opt in localDict.is_active"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="辅导班">
          <a-select
            v-model="form.tutoring_class"
            placeholder="请选择辅导班"
            allow-clear
          >
            <a-option
              v-for="opt in localDict.is_active"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row :gutter="[24, 24]">
      
      <a-col :span="12">
        <a-form-item label="家教">
          <a-select
            v-model="form.private_tutor"
            placeholder="请选择家教"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="性格">
          <a-select
            v-model="form.personality"
            placeholder="请选择性格"
            allow-clear
          >
            <a-option
              v-for="opt in dictStore.getDict?.grade"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row :gutter="[24, 24]">
      <a-col :span="12">
        <a-form-item label="是否住校">
          <a-select
            v-model="form.is_living_on_campus"
            placeholder="请选择是否住校"
            allow-clear
          >
            <a-option
              v-for="opt in localDict.is_active"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="禁止外呼">
          <a-select
            v-model="form.no_call"
            placeholder="请选择是否禁止外呼"
            allow-clear
          >
            <a-option
              v-for="opt in localDict.is_active"
              :key="opt.id"
              :value="opt.key"
            >
              {{ opt.title }}
            </a-option>
          </a-select>
        </a-form-item>
      </a-col>
    </a-row>
    <a-divider> 备注 </a-divider>
    <Remark :user-info="userInfo" />
  </a-form>
</template>

<style scoped>
:deep(.arco-form-item) {
  margin-bottom: 10px;
}
</style>
