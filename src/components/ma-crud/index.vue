<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<template>
  <a-layout-content class="relative flex w-full flex-col lg:h-full">
    <div ref="crudHeaderRef" class="_crud-header mb-2 flex flex-col">
      <MaSearch
        ref="maCrudSearch"
        :columns="settingProps.columns"
        :search-label-width="defaultCrud.searchLabelWidth"
        :search-label-align="defaultCrud.searchLabelAlign"
        :search-customer-layout="defaultCrud.searchCustomerLayout"
        class="__search-panel"
        @search="searchHandler"
      >
        <template v-for="(slot, slotIndex) in searchSlots" :key="slotIndex" #[slot]="{ searchForm, item }">
          <slot :name="`search-${slot}`" v-bind="{ searchForm, item }" />
        </template>
        <template #searchButtons>
          <slot name="searchButtons" />
        </template>
      </MaSearch>
    </div>
    <div class="_crud-content">
      <div ref="crudOperationRef" class="operation-tools mb-3 justify-between lg:flex">
        <a-space class="block lg:flex">
          <slot name="tableBeforeButtons" />
          <slot name="tableButtons">
            <a-button
              v-if="defaultCrud.add.show"
              v-auth="defaultCrud.add.auth || []"
              v-role="defaultCrud.add.role || []"
              type="primary"
              class="mt-2 w-full lg:mt-0 lg:w-auto"
              @click="addAction"
            >
              <icon-plus />
              {{ defaultCrud.add.text || '新增' }}
            </a-button>

            <a-popconfirm content="确定要删除数据吗?" position="bottom" @ok="deletesMultipleAction">
              <a-button
                v-if="defaultCrud.delete.show"
                v-auth="defaultCrud.delete.auth || []"
                v-role="defaultCrud.delete.role || []"
                type="primary"
                status="danger"
                class="mt-2 w-full lg:mt-0 lg:w-auto"
              >
                <icon-delete />
                {{ isRecovery ? defaultCrud.delete.realText || '删除' : defaultCrud.delete.text || '删除' }}
              </a-button>
            </a-popconfirm>

            <a-popconfirm content="确定要恢复数据吗?" position="bottom" @ok="recoverysMultipleAction">
              <a-button
                v-if="defaultCrud.recovery.show && isRecovery"
                v-auth="defaultCrud.recovery.auth || []"
                v-role="defaultCrud.recovery.role || []"
                type="primary"
                status="success"
                class="mt-2 w-full lg:mt-0 lg:w-auto"
              >
                <icon-undo />
                {{ defaultCrud.recovery.text || '恢复' }}
              </a-button>
            </a-popconfirm>

            <a-button
              v-if="defaultCrud.import.show"
              v-auth="defaultCrud.import.auth || []"
              v-role="defaultCrud.import.role || []"
              class="mt-2 w-full lg:mt-0 lg:w-auto"
              @click="importAction"
            >
              <icon-upload />
              {{ defaultCrud.import.text || '导入' }}
            </a-button>

            <a-button
              v-if="defaultCrud.export.show"
              v-auth="defaultCrud.export.auth || []"
              v-role="defaultCrud.export.role || []"
              class="mt-2 w-full lg:mt-0 lg:w-auto"
              @click="exportAction"
            >
              <icon-download />
              {{ defaultCrud.export.text || '导出' }}
            </a-button>

            <a-button
              v-if="defaultCrud.isExpand"
              type="secondary"
              class="mt-2 w-full lg:mt-0 lg:w-auto"
              @click="handlerExpand"
            >
              <icon-expand v-if="!expandState" />
              <icon-shrink v-else />
              {{ expandState ? ' 折叠' : ' 展开' }}
            </a-button>
          </slot>
          <slot name="tableAfterButtons" />
        </a-space>
        <a-space v-if="defaultCrud.showTools" class="mt-2 lg:mt-0">
          <slot name="tools" />
          <a-tooltip
            v-if="defaultCrud.recycleApi && isFunction(defaultCrud.recycleApi)"
            :content="isRecovery ? '显示正常数据' : '显示回收站数据'"
          >
            <a-button shape="circle" @click="switchDataType">
              <icon-swap />
            </a-button>
          </a-tooltip>
          <a-tooltip content="刷新表格">
            <a-button shape="circle" @click="refresh">
              <icon-refresh />
            </a-button>
          </a-tooltip>
          <a-tooltip content="显隐搜索">
            <a-button shape="circle" @click="toggleSearch">
              <icon-search />
            </a-button>
          </a-tooltip>
          <a-tooltip content="设置">
            <a-button shape="circle" @click="tableSetting">
              <icon-settings />
            </a-button>
          </a-tooltip>
        </a-space>
      </div>
      <div ref="crudContentRef">
        <slot name="content" v-bind="tableData">
          <a-table
            v-bind="$attrs"
            ref="tableRef"
            :key="defaultCrud.pk"
            :data="tableData"
            :loading="loading"
            :sticky-header="defaultCrud.stickyHeader"
            :pagination="settingProps.pagination"
            :stripe="defaultCrud.stripe"
            :bordered="defaultCrud.bordered"
            :row-selection="defaultCrud.rowSelection || undefined"
            :expandable="defaultCrud?.expandable"
            :row-key="(defaultCrud.rowSelection && defaultCrud.rowSelection.key) || 'id'"
            :scroll="defaultCrud.scroll"
            :column-resizable="defaultCrud.resizable"
            :size="defaultCrud.size"
            :hide-expand-button-on-empty="defaultCrud.hideExpandButtonOnEmpty"
            :default-expand-all-rows="defaultCrud.expandAllRows"
            :summary="defaultCrud.customerSummary || __summary || defaultCrud.showSummary"
            @selection-change="setSelecteds"
            @sorter-change="handlerSort"
          >
            <template #tr="{ record }">
              <tr class="ma-crud-table-tr" @dblclick="dbClickOpenEdit(record)" />
            </template>

            <template v-if="defaultCrud.showExpandRow" #expand-row="record">
              <slot name="expand-row" v-bind="record" />
            </template>
            <template #columns>
              <MaColumn
                v-if="reloadColumn"
                :options="defaultCrud"
                :columns="columns"
                :search-ref="maCrudSearch"
                :form-ref="maCrudForm"
                :is-recovery="isRecovery"
                :params="requestParams"
                @refresh="() => refresh()"
                @show-image="showImage"
                @show-video="showVideo"
              >
                <template #operationBeforeExtend="{ record, column, rowIndex }">
                  <slot name="operationBeforeExtend" v-bind="{ record, column, rowIndex }" />
                </template>

                <template #operationCell="{ record, column, rowIndex }">
                  <slot name="operationCell" v-bind="{ record, column, rowIndex }" />
                </template>

                <template #operationAfterExtend="{ record, column, rowIndex }">
                  <slot name="operationAfterExtend" v-bind="{ record, column, rowIndex }" />
                </template>

                <template v-for="(slot, slotIndex) in slots" :key="slotIndex" #[slot]="{ record, column, rowIndex }">
                  <slot :name="`${slot}`" v-bind="{ record, column, rowIndex }" />
                </template>
              </MaColumn>
            </template>
            <template
              v-if="defaultCrud.customerSummary || defaultCrud.showSummary"
              #summary-cell="{ column, record, rowIndex }"
            >
              <slot name="summaryCell" v-bind="{ record, column, rowIndex }">
                {{ record[column.dataIndex] }}
              </slot>
            </template>
          </a-table>
        </slot>
      </div>
    </div>
    <div
      v-if="total > 0 && openPagination && !settingProps.pagination"
      ref="crudFooterRef"
      class="_crud-footer mt-3 text-right"
    >
      <a-pagination
        v-model:current="requestParams[config.request.page]"
        :total="total"
        show-total
        show-jumper
        show-page-size
        :simple="isMobile"
        :page-size-options="pageSizeOption"
        :page-size="requestParams[config.request.pageSize]"
        style="display: inline-flex;flex-wrap: wrap"
        @page-size-change="pageSizeChangeHandler"
        @change="pageChangeHandler"
      />
    </div>

    <MaSetting ref="maCrudSetting" v-model="columns" v-model:crud="defaultCrud" />

    <MaForm ref="maCrudForm" v-model="columns" v-model:crud="defaultCrud" @success="requestSuccess" />

    <MaImport ref="maCrudImport" v-model="defaultCrud.import" />

    <a-image-preview v-model:visible="imgVisible" :src="imgUrl" />

    <VideoPreview @register="registerVideoPreviewModal" />
  </a-layout-content>
</template>

<script setup>
import { isFunction } from 'lodash-es'
import { VideoPreview } from '@cps/basic'
import { useModal } from '@cps/modal'

import { Message } from '@arco-design/web-vue'
import MaSearch from './components/search.vue'
import MaForm from './components/form.vue'
import MaSetting from './components/setting.vue'
import MaImport from './components/import.vue'
import MaColumn from './components/column.vue'
import checkAuth from '@/directives/auth/auth'
import config from '@/config/crud'
import { request } from '@/utils/request'
import tool from '@/utils/tool'
import { isArray, isMobile } from '@/utils'
import { useTimeoutFn } from '@/libs/use'
import globalColumn from '@/config/column.ts'

const settingProps = defineProps({
  // 表格数据
  data: { type: [Function, Array], default: () => null },
  // 是否开启表格分页
  pagination: { type: Boolean, default: false },
  // 设置每页记录数
  pageSizeOption: { type: Array, default: () => [] },
  // 每页记录数，会覆盖掉 config/crud.ts 的全局配置
  pageSize: undefined,
  // 增删改查设置
  crud: {
    type: Object,
    default: () => {
      return {
        // 请求api方法
        api: () => {
        },
        // 请求回收站api方法
        recycleApi: undefined,
        // 请求前置处理
        beforeRequest: () => {
        },
        // 请求后置处理
        afterRequest: () => {
        },
        // 请求参数
        requestParams: {},
        // 是否自动请求
        autoRequest: true,
      }
    },
  },

  // 字段列设置
  columns: {
    type: Object,
    default: () => {
    },
  },
})
const loading = ref(true)
const reloadColumn = ref(true)
const openPagination = ref(false)
const imgVisible = ref(false)
const imgUrl = ref('not-image.png')
const pageSizeOption = ref([10, 20, 30, 50, 100])
const total = ref(0)
const requestParams = ref({})
const columns = ref([])
const slots = ref([])
const searchSlots = ref([])
const showSearch = ref(true)
const isRecovery = ref(false)
const expandState = ref(false)

const crudHeaderRef = ref(null)
const crudOperationRef = ref(null)
const crudContentRef = ref(null)
const crudFooterRef = ref(null)
const headerHeight = ref(0)

const selecteds = ref([])

const tableData = ref([])
const tableRef = ref()
const currentApi = ref()

const maCrudSearch = ref(null)
const maCrudSetting = ref(null)
const maCrudForm = ref(null)
const maCrudImport = ref(null)

const defaultCrud = ref({
  // 主键名称
  pk: 'id',
  // 设置选择列
  rowSelection: undefined,
  // 是否显示边框
  bordered: { wrapper: true, cell: true },
  // 是否开启拖拽排序
  dragSort: false,
  // 子节点为空隐藏节点按钮
  hideExpandButtonOnEmpty: true,
  // 默认展开所有行
  expandAllRows: false,
  // 默认展开搜索
  expandSearch: true,
  // 斑马线
  stripe: true,
  // 新增、编辑、删除完成后是否刷新表格
  dataCompleteRefresh: true,
  // 表格大小
  size: 'large',
  // 是否开启双击编辑数据
  isDbClickEdit: false,
  // 是否显示展开/折叠按钮
  isExpand: false,
  // 是否显示自定义
  showExpandRow: false,
  // 是否显示总结行
  showSummary: false,
  // 自定义总结行，要传入函数
  customerSummary: false,
  // 是否显示工具栏
  showTools: true,
  // 表头是否吸顶
  stickyHeader: true,
  // 开启新增编辑组件显示顺序自定义
  openViewOrdered: false,
  // 页面布局方式，支持 normal（标准）和 fixed（固定）两种
  pageLayout: 'normal',
  // 默认统一设置列宽度
  columnWidth: 100,
  // 新增和编辑显示设置
  viewLayoutSetting: {
    // 布局方式, 支持 auto（自动） 和 customer（自定义）两种
    layout: 'auto',
    // 显示方式支持模态框和抽屉: modal drawer
    viewType: 'modal',
    // 显示宽度
    width: 600,
    // 是否全屏，只有modal有效
    isFull: false,
    // 表单设置一行多少列，会自适应，在布局为 auto 下生效
    cols: 1,
    // 标签对齐方式
    labelAlign: 'center',
  },
  // 搜索栏是否自定义布局
  searchCustomerLayout: false,
  add: {
    // 新增api
    api: undefined,
    // 显示新增按钮的权限
    auth: [],
    // 显示新增按钮的角色
    role: [],
    // 按钮文案
    text: '新增',
    // 是否显示
    show: false,
  },
  edit: {
    // 编辑api
    api: undefined,
    // 显示编辑按钮的权限
    auth: [],
    // 显示编辑按钮的角色
    role: [],
    // 按钮文案
    text: '编辑',
    // 是否显示
    show: false,
  },
  delete: {
    // 删除api
    api: undefined,
    // 显示删除按钮的权限
    auth: [],
    // 显示删除按钮的角色
    role: [],
    // 按钮文案
    text: '删除',

    // 真实删除api
    realApi: undefined,
    // 显示真实删除按钮的权限
    realAuth: [],
    // 显示真实删除按钮的角色
    realRole: [],
    // 真实按钮文案
    realText: '删除',

    // 是否显示
    show: false,
  },
  recovery: {
    // 恢复api
    api: undefined,
    // 显示恢复按钮的权限
    auth: [],
    // 显示恢复按钮的角色
    role: [],
    // 按钮文案
    text: '恢复',
    // 是否显示
    show: false,
  },
  // see: {
  //   // 显示查看按钮的权限
  //   auth: [],
  //   // 显示查看按钮的角色
  //   role: [],
  //   // 按钮文案
  //   text: '查看',
  //   // 是否显示
  //   show: false,
  // },
  import: {
    // 导入url
    url: undefined,
    // 下载模板地址
    templateUrl: undefined,
    // 显示导入按钮的权限
    auth: [],
    // 显示导入按钮的角色
    role: [],
    // 按钮文案
    text: '导入',
    // 是否显示
    show: false,
  },
  export: {
    // 导出url
    url: undefined,
    // 显示导出按钮的权限
    auth: [],
    // 显示导出按钮的角色
    role: [],
    // 按钮文案
    text: '导出',
    // 是否显示
    show: false,
  },
  // 是否显示索引列
  showIndex: false,
  // 索引列名称
  indexLabel: '序号',
  // 设置请求数据label
  requestParamsLabel: undefined,
  // pageLayout =fixed 时,高度偏移量
  offsetHeight: 0,
  // 表格滚动默认宽高
  scroll: { x: '100%', y: '100%' },
  // 调整列宽
  resizable: true,
  // 是否显示操作列
  operationColumn: false,
  // 操作列宽度
  operationWidth: 160,
  // 操作列名称
  operationColumnText: '操作',
})

watch(
  () => settingProps.pageSizeOption,
  (val) => {
    pageSizeOption.value = val
  },
)

watch(
  () => {
    return {
      pageLayout: defaultCrud.value.pageLayout,
      openPagination: openPagination.value,
    }
  },
  (val, oldValue) => {
    if (val.pageLayout === 'fixed') {
      nextTick(() => {
        headerHeight.value = crudHeaderRef.value.offsetHeight
        settingFixedPage(val.openPagination)
      })
    }
  },
)

watch(
  () => settingProps.crud.requestParams,
  (val) => {
    requestParams.value = val
  },
  { deep: true },
)

watch(
  () => settingProps.api,
  () => {
    requestData()
  },
  { deep: true },
)

function getSlot(cls = []) {
  const sls = []
  cls.forEach((item) => {
    if (item.children && item.children.length > 0) {
      const tmp = getSlot(item.children)
      sls.push(...tmp)
    }
    else if (item.dataIndex) {
      sls.push(item.dataIndex)
    }
  })
  return sls
}

function showImage(url) {
  imgUrl.value = url
  imgVisible.value = true
}
const [registerVideoPreviewModal, { openModal: openVideoPreviewModal }] = useModal()
function showVideo(url) {
  openVideoPreviewModal?.(true, { url })
}

function getSearchSlot() {
  const sls = []
  settingProps.columns.forEach((item) => {
    if (item.search && item.search === true)
      sls.push(item.dataIndex)
  })
  return sls
}

slots.value = getSlot(settingProps.columns)
searchSlots.value = getSearchSlot(settingProps.columns)

function initRequestParams() {
  // 修复第一次自动请求不携带搜索默认值
  const searchDefaultValue = {}
  settingProps.columns.forEach((item) => {
    item.searchDefaultValue && (searchDefaultValue[item.dataIndex] = item.searchDefaultValue)
  })
  requestParams.value[config.request.page] = 1
  requestParams.value[config.request.pageSize] = config.pageSize
  if (settingProps.crud.requestParamsLabel)
    requestParams.value[settingProps.crud.requestParamsLabel] = settingProps.crud.requestParams
  else
    requestParams.value = Object.assign(requestParams.value, settingProps.crud.requestParams, searchDefaultValue)
}

defaultCrud.value = { ...defaultCrud.value, ...settingProps.crud }
columns.value = [...settingProps.columns]
showSearch.value = !defaultCrud.value.expandSearch
async function requestData() {
  columns.value.forEach((item, index) => {
    // 公用模板
    if (item.common && globalColumn[item.dataIndex])
      columns.value[index] = globalColumn[item.dataIndex]

    !item.width && (item.width = defaultCrud.value.columnWidth)
  })
  if (defaultCrud.value.showIndex && columns.value.length > 0 && columns.value[0].dataIndex !== '__index')
    columns.value.unshift({ title: defaultCrud.value.indexLabel, dataIndex: '__index', width: 70, fixed: 'left' })

  if (defaultCrud.value.operationColumn && columns.value.length > 0 && columns.value[columns.value.length - 1].dataIndex !== '__operation')
    columns.value.push({ title: defaultCrud.value.operationColumnText, dataIndex: '__operation', width: defaultCrud.value.operationWidth, align: 'center', fixed: isMobile ? '' : 'right' })

  initRequestParams()
  await refresh()
}

async function requestHandle() {
  loading.value = true

  isFunction(settingProps.crud.beforeRequest) && settingProps.crud.beforeRequest(requestParams.value)

  if (isFunction(currentApi.value)) {
    const response = config.parseResponseData(await currentApi.value(requestParams.value))
    if (response.rows) {
      tableData.value = response.rows
      if (response.pageInfo) {
        total.value = response.pageInfo.total
        openPagination.value = true
      }
    }
    else {
      tableData.value = response
    }
  }
  else {
    console.error('ma-crud error：crud.api not is Function.')
  }

  isFunction(settingProps.crud.afterRequest) && settingProps.crud.afterRequest(tableData.value)
  // 修复全部展开不生效
  if (defaultCrud.value.expandAllRows) {
    useTimeoutFn(() => {
      expandState.value = false
      handlerExpand()
    }, 16)
  }

  loading.value = false
}

async function refresh() {
  if (settingProps.data) {
    loading.value = true
    const data = isArray(settingProps.data) ? settingProps.data : config.parseResponseData(await settingProps.data(requestParams.value))
    if (data.rows) {
      tableData.value = data.rows
      openPagination.value = true
    }
    else {
      tableData.value = data
    }
    loading.value = false
  }
  else {
    currentApi.value
          = (isRecovery.value && defaultCrud.value.recycleApi && isFunction(defaultCrud.value.recycleApi))
        ? defaultCrud.value.recycleApi
        : defaultCrud.value.api
    await requestHandle()
  }
}

function searchHandler(formData) {
  if (settingProps.crud.requestParamsLabel && requestParams.value[settingProps.crud.requestParamsLabel])
    requestParams.value[settingProps.crud.requestParamsLabel] = Object.assign(requestParams.value[settingProps.crud.requestParamsLabel], formData)
  else if (settingProps.crud.requestParamsLabel)
    requestParams.value[settingProps.crud.requestParamsLabel] = Object.assign({}, formData)
  else
    requestParams.value = Object.assign(requestParams.value, formData)

  if (settingProps.crud.beforeSearch && isFunction(settingProps.crud.beforeSearch))
    settingProps.crud.beforeSearch(requestParams.value)

  pageChangeHandler(1)
}

function pageSizeChangeHandler(pageSize) {
  requestParams.value[config.request.page] = 1
  requestParams.value[config.request.pageSize] = pageSize
  refresh()
}

function pageChangeHandler(currentPage) {
  requestParams.value[config.request.page] = currentPage
  refresh()
}

function toggleSearch() {
  const dom = crudHeaderRef.value?.style
  if (dom) {
    dom.display = showSearch.value ? 'none' : 'block'
    showSearch.value = !showSearch.value
    if (openPagination.value)
      headerHeight.value = crudHeaderRef.value.offsetHeight === 0 ? 24 : crudHeaderRef.value.offsetHeight + 32
    else
      headerHeight.value = crudHeaderRef.value.offsetHeight === 0 ? -8 : crudHeaderRef.value.offsetHeight

    defaultCrud.value.pageLayout === 'fixed' && settingFixedPage()
  }
}

function tableSetting() {
  maCrudSetting.value.open()
}

async function requestSuccess(response) {
  if (response && response.code && response.code === 200) {
    defaultCrud.value.dataCompleteRefresh && (await refresh())
    if (reloadColumn.value) {
      reloadColumn.value = false
      nextTick(() => {
        reloadColumn.value = true
      })
    }
  }
}

function getIndex(rowIndex) {
  if (requestParams.value[config.request.page] === 1)
    return rowIndex + 1
  else
    return requestParams.value[config.request.page] * requestParams.value[config.request.pageSize] + rowIndex
}

function addAction() {
  isFunction(defaultCrud.value.beforeOpenAdd) && defaultCrud.value.beforeOpenAdd()
  maCrudForm.value.add()
}

function editAction(record) {
  isFunction(defaultCrud.value.beforeOpenEdit) && defaultCrud.value.beforeOpenEdit(record)
  maCrudForm.value.edit(record)
}

function dbClickOpenEdit(record) {
  if (defaultCrud.value.isDbClickEdit) {
    if (isRecovery.value) {
      Message.error('回收站数据不可编辑')
      return
    }

    if (isArray(defaultCrud.value.edit.auth)) {
      for (const index in defaultCrud.value.edit.auth) {
        if (!checkAuth(defaultCrud.value.edit.auth[index])) {
          Message.error('没有编辑数据的权限')
          return
        }
      }

      if (defaultCrud.value.edit.api && isFunction(defaultCrud.value.edit.api))
        editAction(record)
    }
  }
}

const importAction = () => maCrudImport.value.open()

const exportLoading = ref(false)
function exportAction() {
  if (total.value > 10000)
    return Message.info('不能导出超过1万条的数据!')

  Message.info('请求服务器下载文件中...')
  const data = settingProps.crud.requestParamsLabel
    ? requestParams.value[settingProps.crud.requestParamsLabel]
    : requestParams.value
  const download = url => request({ url, data, method: 'post', timeout: 6 * 60 * 1000, responseType: 'blob' })

  exportLoading.value = true
  download(defaultCrud.value.export.url)
    .then((res) => {
      tool.download(res)
      Message.success('请求成功，文件开始下载')
      exportLoading.value = false
    })
    .catch(() => {
      Message.error('请求服务器错误，下载失败')
      exportLoading.value = false
    })
}

async function deletesMultipleAction() {
  if (selecteds.value && selecteds.value.length > 0) {
    const api = isRecovery.value ? defaultCrud.value.delete.realApi : defaultCrud.value.delete.api
    let data = {}
    if (defaultCrud.value.beforeDelete && isFunction(defaultCrud.value.beforeDelete))
      data = defaultCrud.value.beforeDelete()

    const response = await api(Object.assign({ ids: selecteds.value }, data))
    if (defaultCrud.value.afterDelete && isFunction(defaultCrud.value.afterDelete))
      defaultCrud.value.afterDelete(response)

    Message.success(response.message || '删除成功！')
    refresh()
  }
  else {
    Message.error('至少选择一条数据')
  }
}

async function recoverysMultipleAction() {
  if (selecteds.value && selecteds.value.length > 0) {
    const response = await defaultCrud.value.recovery.api({ ids: selecteds.value })
    Message.success(response.message || '恢复成功！')
    refresh()
  }
  else {
    Message.error('至少选择一条数据')
  }
}

function setSelecteds(key) {
  selecteds.value = key
}

function switchDataType() {
  isRecovery.value = !isRecovery.value
  currentApi.value
        = (isRecovery.value && defaultCrud.value.recycleApi && isFunction(defaultCrud.value.recycleApi))
      ? defaultCrud.value.recycleApi
      : defaultCrud.value.api
  requestData()
}

function handlerExpand() {
  expandState.value = !expandState.value
  expandState.value ? tableRef.value.expandAll(true) : tableRef.value.expandAll(false)
}

function handlerSort(name, type) {
  const col = columns.value.find(item => name === item.dataIndex)
  if (col.sortable && col.sortable.sorter) {
    if (type) {
      requestParams.value.orderBy = name
      requestParams.value.orderType = type === 'ascend' ? 'asc' : 'desc'
    }
    else {
      requestParams.value.orderBy = undefined
      requestParams.value.orderType = undefined
    }
    requestData()
  }
}

function getTableData() {
  return tableData.value
}

function __summary({ data }) {
  if (defaultCrud.value.showSummary && isArray(defaultCrud.value.summary)) {
    const summary = defaultCrud.value.summary
    const summaryData = {}
    const length = data.length || 0
    summary.forEach((item) => {
      summaryData[item.dataIndex] = 0
      data.forEach((record) => {
        if (record[item.dataIndex]) {
          if (item.action && item.action === 'sum')
            summaryData[item.dataIndex] += Number.parseFloat(record[item.dataIndex])

          if (item.action && item.action === 'avg')
            summaryData[item.dataIndex] += Number.parseFloat(record[item.dataIndex]) / length
        }
      })
    })

    for (const i in summaryData)
      summaryData[i] = tool.groupSeparator(summaryData[i].toFixed(2))

    return [summaryData]
  }
}

if (typeof settingProps.crud.autoRequest == 'undefined' || settingProps.crud.autoRequest) {
  nextTick()
  requestData()
}

nextTick(() => {
  document.querySelector('.arco-table-body').className += ' customer-scrollbar'
  toggleSearch()
})

const tableHeight = ref()
function settingFixedPage(openPage = false) {
  const workAreaHeight = document.querySelector('.work-area').offsetHeight
  const tempHeight = headerHeight.value + 120 + (openPage ? 32 : -12) + (defaultCrud.value?.offsetHeight ?? 0)
  tableHeight.value = `${workAreaHeight - tempHeight}px`
  defaultCrud.value.scroll.y = tableHeight.value
  defaultCrud.value.scroll.maxHeight = tableHeight.value
}

defineExpose({
  refresh,
  requestData,
  addAction,
  editAction,
  getTableData,
  setSelecteds,
  requestParams,
  isRecovery,
  tableRef,
  maCrudForm,
  maCrudSearch,
  maCrudImport,
  maCrudSetting,
})
</script>

<style scoped>
.__search-panel {
  transition: display 1s; overflow: hidden; width: 100%;
}

._crud-footer {
  z-index: 10;
}
._crud-content :deep(.arco-table-body){
height: v-bind(tableHeight);
}
</style>
