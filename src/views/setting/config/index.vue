<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup>
import config from '@/api/setting/config'
import { auth } from '@/utils/common'
import { Message } from '@arco-design/web-vue'
import { nextTick, ref } from 'vue'
import AddConfig from './components/addConfig.vue'
import AddGroup from './components/addGroup.vue'
import ManageConfig from './components/manageConfig.vue'

const active = ref('0-1')
const name = ref('')
const deleteGroupData = ref({ name: '' })
const maFormRef = ref()
const manageConfigRef = ref()
const addGroupRef = ref()
const formArray = ref({})
const optionsArray = ref([])
const configGroupData = ref([])
const deleteVisible = ref(false)

function openDeleteModal(data) {
  const id = data.split('-')[1]
  if (id == 1 || id == 2) {
    Message.info('该配置为系统核心配置，无法删除')
    return
  }
  deleteGroupData.value = configGroupData.value.find(item => item.id == id)
  deleteVisible.value = true
}

function handleChange(key) {
  const params = key.split('-')
  maFormRef.value[params[0]].init()
  active.value = key
}

async function getConfigGroupList() {
  const response = await config.getConfigGroupList()
  configGroupData.value = response.data
  configGroupData.value.map(async (item) => {
    formArray.value[item.id] = {}
    optionsArray.value[item.id] = []
    getConfigData(item.id)
  })
}

async function getConfigData(id) {
  const params = {
    group_id: id,
    orderBy: 'sort',
    orderType: 'desc',
  }
  const response = await config.getConfigList(params)
  const form = {}
  optionsArray.value[id] = response.data.map((item) => {
    const option = { title: item.name, dataIndex: item.key, formType: item.input_type, dict: {}, labelWidth: '120px' }
    const allowDictType = ['select', 'radio', 'checkbox']
    if (allowDictType.includes(item.input_type)) {
      option.dict = { data: item.config_select_data }
    }
    if (item.input_type === 'switch') {
      switch (typeof item.value) {
        case 'string':
          option.checkedValue = 'true'
          option.uncheckedValue = ''
          break
        case 'number':
          option.checkedValue = 1
          option.uncheckedValue = 0
          break
      }
    }
    form[item.key] = item.value
    return option
  })
  formArray.value[id] = form
}

function manageConfigModal() {
  manageConfigRef.value.open(active.value.split('-')[1])
}

const addGroupModal = () => addGroupRef.value.open()
function addGroupSuccess(result) {
  if (result) {
    Message.success('配置组保存成功')
    getConfigGroupList()
    return
  }
  Message.success('配置组保存失败')
}

function addConfigSuccess(result) {
  if (result) {
    Message.success('配置添加成功')
    getConfigGroupList()
    return
  }
  Message.success('配置添加失败')
}

async function deleteConfigGroup(done) {
  if (name.value !== deleteGroupData.value.name) {
    Message.error(`输入错误，验证失败`)
    done(false)
    return
  }

  const response = await config.deleteConfigGroup({ id: deleteGroupData.value.id })
  if (response.success) {
    Message.success('配置删除成功')
    deleteGroupData.value = {}
    getConfigGroupList()
    done(true)
  }
}

async function submit(data, done) {
  if (!auth(['setting:config:update'])) {
    Message.info('没有权限修改配置')
  }
  done(true)
  const response = await config.updateByKeys(data)
  if (response.success) {
    Message.success(response.message)
  }
  done(false)
}

getConfigGroupList()
nextTick(() => maFormRef.value && maFormRef.value[0].init())
</script>

<script>
export default { name: 'setting:config' }
</script>

<template>
  <div class="justify-between lg:flex">
    <div class="ma-content-block h-full p-5 lg:w-1/2">
      <a-tabs
        v-model:active-key="active"
        type="rounded"
        :updateable="true"
        auto-switch
        :editable="true"
        @delete="openDeleteModal"
        @change="handleChange"
      >
        <template #extra>
          <a-space>
            <a-tooltip content="添加组">
              <a-button v-auth="['setting:config:save']" shape="round" type="primary" @click="addGroupModal">
                <template #icon>
                  <icon-plus />
                </template>
              </a-button>
            </a-tooltip>

            <a-tooltip content="管理该组配置">
              <a-button v-auth="['setting:config:index']" shape="round" type="primary" @click="manageConfigModal">
                <template #icon>
                  <icon-settings />
                </template>
              </a-button>
            </a-tooltip>
          </a-space>
        </template>
        <a-tab-pane v-for="(item, index) in configGroupData" :key="`${index}-${item.id}`" :title="item.name">
          <ma-form
            ref="maFormRef"
            v-model="formArray[item.id]"
            v-model:columns="optionsArray[item.id]"
            class="mt-3"
            @submit="submit"
          />
        </a-tab-pane>
      </a-tabs>
    </div>

    <div v-if="$common.auth(['setting:config:save'])" class="ma-content-block mt-3 h-full p-5 lg:ml-3 lg:mt-0 lg:w-1/2">
      <AddConfig @success="addConfigSuccess" />
    </div>

    <a-modal v-model:visible="deleteVisible" type="warning" :on-before-ok="deleteConfigGroup">
      <template #title>
        危险操作
      </template>
      <div class="mb-2">
        确定要删除 <span class="text-red-500 font-black underline">{{ deleteGroupData.name }}</span> 配置组吗？
      </div>
      <div>
        此操作会删除组和所属组配置项，如果执行请在下面输入框输入：<span class="text-red-500">{{
          deleteGroupData.name
        }}</span>
      </div>
      <a-input v-model="name" :placeholder="`请输入 ${deleteGroupData.name}`" class="mt-2" />
    </a-modal>

    <AddGroup ref="addGroupRef" @success="addGroupSuccess" />

    <ManageConfig ref="manageConfigRef" />
  </div>
</template>

<style scoped></style>
