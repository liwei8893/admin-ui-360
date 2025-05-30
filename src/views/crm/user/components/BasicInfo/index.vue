<script setup lang="ts">
import type { UserInfoType } from '@/types/users.ts'
import TimeLine from '@/views/crm/user/components/BasicInfo/TimeLine.vue'
import UserForm from '@/views/crm/user/components/BasicInfo/UserForm.vue'

const height = inject<ComputedRef<number>>('crmUserDetailModalHeight')
const userInfo = defineModel<UserInfoType>('userInfo', { required: true })
</script>

<template>
  <a-row :gutter="[24, 24]">
    <a-col :span="12" class="overflow-y-scroll" style="border-right:5px solid #eee;" :style="{ height: `${height}px` }">
      <UserForm :key="userInfo.id" v-model:user-info="userInfo" />
    </a-col>
    <a-col :span="12" class="overflow-y-scroll" :style="{ height: `${height}px` }">
      <TimeLine :key="userInfo.id" :user-info="userInfo" />
    </a-col>
  </a-row>
</template>

<style scoped>

</style>
