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
import { ref } from 'vue'
import { Message } from '@arco-design/web-vue'
import role from '@/api/system/role'
import dept from '@/api/system/dept'

const emit = defineEmits(['success'])
const visible = ref(false)
const loading = ref(true)
const deptList = ref([])
const selectKeys = ref([])
const cancelLinkage = ref(false)
const tree = ref()
const form = ref({ name: undefined, code: undefined, data_scope: 1 })
const scopeList = ref([
  { value: 1, label: '全部数据权限' },
  { value: 2, label: '自定义数据权限' },
  { value: 3, label: '本部门数据权限' },
  { value: 4, label: '本部门及以下数据权限' },
  { value: 5, label: '本人数据权限' },
])

function open(row) {
  form.value = { id: row.id, name: row.name, code: row.code, data_scope: row.data_scope }
  handlerExpand(false)
  handlerSelect(false)
  handlerLinkage(false)
  setData(row.id)
  visible.value = true
}

function handlerExpand(value) {
  tree.value.maTree.expandAll(value)
}

function handlerSelect(value) {
  tree.value.maTree.checkAll(value)
}

function handlerLinkage(value) {
  cancelLinkage.value = value
}

function handlerClick(value) {
  const t = tree.value.maTree
  const nodes = t.getExpandedNodes().map(item => item.id)
  t.expandNode(value, !nodes.includes(value[0]))
}

async function setData(roleId) {
  const deptResponse = await dept.tree({ scope: true })
  deptList.value = deptResponse.data
  const roleResponse = await role.getDeptByRole(roleId)
  selectKeys.value = roleResponse.data[0].depts.map(item => item.id)
  selectKeys.value.length > 0 && handlerLinkage(true)
  loading.value = false
}

async function submit(done) {
  const nodes = tree.value.maTree.getCheckedNodes()
  const ids = nodes.map(item => item.id)
  const response = await role.updateDataPermission(form.value.id, { data_scope: form.value.data_scope, dept_ids: ids })
  response.success && Message.success(response.message)
  emit('success')
  done(true)
}

const close = () => visible.value = false

defineExpose({ open })
</script>

<template>
  <a-modal v-model:visible="visible" @cancel="close" @before-ok="submit">
    <template #title>
      数据权限
    </template>
    <a-form :model="form">
      <a-form-item label="角色名称" field="name">
        <a-input v-model="form.name" disabled />
      </a-form-item>
      <a-form-item label="角色标识" field="code">
        <a-input v-model="form.code" disabled />
      </a-form-item>
      <a-form-item label="数据边界" field="data_scope">
        <a-select v-model="form.data_scope">
          <a-option
            v-for="item in scopeList"
            :key="item"
            :value="item.value"
          >
            {{ item.label }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item v-show="form.data_scope == '2'" label="部门列表" field="dept_ids">
        <a-spin :loading="loading" tip="部门加载中..." class="w-full">
          <div class="w-full">
            <a-space class="mt-1.5" size="large">
              <a-checkbox @change="handlerExpand">
                展开/折叠
              </a-checkbox>
              <a-checkbox @change="handlerSelect">
                全选/全不选
              </a-checkbox>
              <a-checkbox v-model="cancelLinkage" @change="handlerLinkage">
                关闭父子级联动
              </a-checkbox>
            </a-space>
            <div class="tree-container p-2">
              <ma-tree-slider
                ref="tree"
                v-model="deptList"
                v-model:checked-keys="selectKeys"
                checkable
                :field-names="{ title: 'label', key: 'id' }"
                search-placeholder="过滤部门"
                :check-strictly="cancelLinkage"
                :virtual-list-props="{ height: 300 }"
                @click="handlerClick"
              />
            </div>
          </div>
        </a-spin>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<style scoped>
.tree-container {
  border: 1px solid var(--color-fill-2);
  max-height: 350px;
  padding-bottom: 8px;
  margin-top: 5px;
}
</style>
