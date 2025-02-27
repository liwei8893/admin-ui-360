<script lang="tsx" setup>
import type { SignupConfigMode } from '@/api/course/signupConfig.ts'
import type { UserInfoType } from '@/types/users.ts'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { cloneDeep } from '@/utils'
import { SignupColumns, SignupCrud } from '@/views/users/list/components/modal/data'
import { Message } from '@arco-design/web-vue'

const emit = defineEmits(['success', 'register'])
const showModal = ref(false)
const crudRef = useTemplateRef('crudRef')
const crud = reactive<BasicCrud>({ ...SignupCrud })

const columns = reactive<BasicColumn[]>([...SignupColumns])

const userInfo = ref<UserInfoType>()
function openModal(data: UserInfoType) {
  userInfo.value = { ...data }
  showModal.value = true
}
onMounted(async () => {
  await nextTick()
  crudRef.value?.requestData()
})

const selected = ref<number[]>([])

async function handleOk(done: (closed: boolean) => void) {
  try {
    if (!crudRef.value?.getTableData()?.length) {
      return false
    }
    const tableData: Recordable = cloneDeep<SignupConfigMode[]>(crudRef.value.getTableData()).filter(item => selected.value.includes(item.id))
    if (!tableData.length) {
      Message.error('请勾选报名课程')
      return false
    }

    const params: Recordable = tableData.map((item) => {
      item.course_signup = item.course_signup.map(signup => signup.id)
      item.userId = userInfo.value?.id
      return item
    })

    const res = await useApi.orders.signup.adminSave(params)
    if (res.success)
      Message.success(res.message)
    crudRef.value?.tableRef.selectAll(false)
    done(true)
    emit('success')
  }
  finally {
    done(false)
  }
}

function handleClose() {
  crudRef.value?.tableRef.selectAll(false)
}
defineExpose({
  openModal,
})
</script>

<script lang="tsx">
export default { name: 'SignupModal' }
</script>

<template>
  <a-modal v-model:visible="showModal" fullscreen title="报名课程" v-bind="$attrs" :on-before-ok="handleOk" @close="handleClose">
    <template #title>
      <div class="flex items-center space-x-4">
        <span>名称:{{ userInfo?.user_name }}</span>
        <span>电话:{{ userInfo?.mobile }}</span>
        <span>平台:{{ userInfo?.platform }}</span>
      </div>
    </template>
    <ma-crud ref="crudRef" v-model:selected-keys="selected" :columns="columns" :crud="crud">
      <template #day="{ record }">
        <a-radio-group v-model="record.day">
          <a-radio :value="365" class="w-[40px]">
            一年
          </a-radio>
          <a-radio :value="731" class="w-[40px]">
            二年
          </a-radio>
          <a-radio :value="1095" class="w-[40px]">
            三年
          </a-radio>
        </a-radio-group>
        <a-input-number v-model="record.day" class="w-[90px]" hide-button placeholder="天数">
          <template #suffix>
            天
          </template>
        </a-input-number>
      </template>
      <template #chapter_count_auth="{ record }">
        <a-radio-group v-model="record.chapter_count_auth">
          <a-radio :value="0" class="w-[40px]">
            全部
          </a-radio>
          <a-radio :value="20" class="w-[40px]">
            20节
          </a-radio>
        </a-radio-group>
        <a-input-number v-model="record.chapter_count_auth" class="w-[90px]" hide-button placeholder="节数">
          <template #suffix>
            节
          </template>
        </a-input-number>
      </template>
      <template #real_year="{ record }">
        <a-input-number v-model="record.real_year" class="w-[80px]" hide-button placeholder="年数" />
      </template>
    </ma-crud>
  </a-modal>
</template>

<style scoped></style>
