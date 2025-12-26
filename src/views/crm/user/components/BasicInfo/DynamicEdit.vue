<script setup lang="ts">
import type { UserDetailKey, UserDetailModel } from '@/api/crm/typing.ts'
import type { DictModel } from '@/store/modules/dict.ts'
import type { UserInfoType } from '@/types/users.ts'
import { Message } from '@arco-design/web-vue'
import { isArray } from 'lodash-es'
import { useApi } from '@/api'

const { formKey, dictData, model = 'users_detail' } = defineProps<{
  formKey: UserDetailKey | 'grade_id' | 'user_name'
  dictData?: DictModel[]
  model?: 'users' | 'users_detail'
}>()
const userInfo = inject<Ref<UserInfoType>>('userInfo')
const userDetail = inject<Ref<UserDetailModel>>('userDetail')

const modelValue = defineModel()
const edit = ref(false)
const originalValue = ref(modelValue.value)

const loading = ref(false)

const viewText = computed(() => {
  if (dictData && !isArray(modelValue.value)) {
    return dictData?.find(item => String(item.key) === String(modelValue.value))?.title || '--'
  }
  else if (dictData && isArray(modelValue.value)) {
    return modelValue.value.map((item: string) => dictData.find(dict => String(dict.key) === String(item))?.title).join(',') || '--'
  }
  else {
    return modelValue.value || '--'
  }
})

async function handleSave() {
  if (modelValue.value === originalValue.value) {
    edit.value = false
    return
  }
  if (!userInfo?.value.id) {
    Message.error('用户信息不存在')
    return
  }
  try {
    loading.value = true
    if (model === 'users') {
      await useApi.users.user.update(userInfo.value.id, {
        [formKey]: modelValue.value,
      })
    }
    else {
      await useApi.crm.user.saveDetail({
        [formKey]: modelValue.value,
        user_id: userInfo.value.id,
        id: userDetail?.value?.id,
      } as unknown as UserDetailModel)
    }
    Message.success('保存成功!')
    originalValue.value = modelValue.value
    edit.value = false
  }
  finally {
    loading.value = false
  }
}
function handleReset() {
  modelValue.value = originalValue.value
  edit.value = false
}
</script>

<template>
  <div>
    <div v-if="!edit" class="w-full">
      <slot name="view">
        <span>{{ viewText }}</span>
      </slot>
      <icon-edit class="ml-1 cursor-pointer opacity-15 hover:opacity-100" @click="edit = true" />
    </div>
    <a-spin v-else class="flex items-center px-[10px] space-x-2" :loading="loading">
      <slot />
      <icon-check-circle class="cursor-pointer text-[24px]" @click="handleSave" />
      <icon-close-circle class="cursor-pointer text-[24px]" @click="handleReset" />
    </a-spin>
  </div>
</template>

<style scoped>

</style>
