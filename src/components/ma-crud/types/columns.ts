/**
 * 表单组件类型
 */
import type { FieldRule } from '@arco-design/web-vue'
import type { BasicCrud } from '@cps/ma-crud/types/crud'
import type { VNodeChild } from 'vue'

export type FormDateType
  = | 'radio'
    | 'checkbox'
    | 'select'
    | 'transfer'
    | 'tree-select'
    | 'cascader'
    | 'date'
    | 'month'
    | 'year'
    | 'week'
    | 'quarter'
    | 'range'
    | 'time'
    | 'input'
    | 'password'
    | 'textarea'
    | 'upload'
    | 'select-user'
    | 'editor'
    | 'code-editor'
    | 'icon'
    | 'user-info'
    | 'city-linkage'
    | 'form-group'
    | 'select-resource'
    | 'input-number'
    | 'SelectCourse'
    | 'SelectCourseOne'
    | 'SelectTable'
    | 'SelectUsers'
    | 'SelectTag' | 'SelectResource' | 'SelectCourseQuestion' | 'QiniuUpload'

/**
 * 列字典
 */
export interface ColumnDict {
  // 字典名称,快捷查询字典接口查询
  name?: string
  // 自定义url查询
  url?: string
  // url查询方法,填写url之后生效
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  // url查询params数据,填写url之后生效
  params?: object
  // url查询body数据,填写url之后生效
  body?: object
  // 直接设置字典值
  data?: any[] | AnyFunction<any>
  // 表格列的值是否翻译为字典对应标签
  translation?: boolean
  // 表格key 和 value的props设置
  props?: {
    label?: string
    value?: string
  }
}

export interface ComponentProps {
  title?: string
  tagField?: string
  keyField?: string
  recordModelField?: string
  mimeType?: 'image' | 'text' | 'audio' | 'video' | 'application'
  readonly?: boolean
  returnType?: string
  [key: string]: any
}

export interface BasicColumn {
  searchSpan?: number
  autocomplete?: string
  treeCheckStrictly?: boolean
  treeCheckable?: boolean
  labelWidth?: string
  rounded?: boolean
  span?: number
  // sort 排序从大到小
  searchSort?: number
  // 数字input精度
  precision?: number
  min?: number
  max?: number
  // 标题
  title: string
  // 字段名称
  dataIndex: string
  // 组件类型
  formType?: FormDateType
  // 组件props
  component?: {
    crud?: BasicCrud
    columns?: BasicColumn[]
    props?: ComponentProps
  }
  // showTime 日期选择组件,是否显示时间
  showTime?: boolean
  // defaultValue 日期选择组件 默认值
  defaultValue?: (Date | string | number)[] | Date | string | number
  // 时间日期选择器 格式化
  format?: string
  // 时间选择组件类型
  timeType?: 'time' | 'time-range'
  // 选择时间跳过确认
  disableConfirm?: boolean
  timePickerProps?: { defaultValue?: string[] }
  // 上传类型,暂时不知道意思
  onlyData?: boolean
  returnType?: string
  chunk?: boolean
  // 限制上传文件大小
  size?: number
  type?: 'image' | 'file' | 'video'
  //
  modelValue?: Array<any>
  // formType===upload时限制上传文件格式
  accept?: string
  // select 多选
  multiple?: boolean
  // 表格列对齐方式
  align?: 'center' | 'right' | 'left'
  // 表格列固定
  fixed?: 'left' | 'right'
  // 字段是否加入搜索
  search?: boolean
  // 列宽
  width?: number | 'auto'
  // 表格列是否隐藏
  hide?: boolean
  // 编辑|创建 通用是否显示字段
  display?: boolean
  // 添加弹窗是否显示字段
  addDisplay?: boolean
  // 编辑弹窗是否显示字段
  editDisplay?: boolean
  // 编辑|创建 通用是否禁用字段
  disabled?: boolean
  // 添加弹窗是否禁用字段
  addDisabled?: boolean
  // 编辑弹窗是否禁用字段
  editDisabled?: boolean
  // 编辑|创建 通用是否只读字段
  readonly?: boolean
  // 添加弹窗是否只读字段
  addReadonly?: boolean
  // 编辑弹窗是否只读字段
  editReadonly?: boolean
  // 自定义渲染
  customRender?: (({ record, column, rowIndex }) => VNodeChild) | VNodeChild
  // 字段新增时默认值
  addDefaultValue?: any | ((record: Record<string, any>) => any)
  // 字段编辑时默认值
  editDefaultValue?: any | ((record: Record<string, any>) => any)
  // select,radio,treeSelect,下拉字典配置
  dict?: ColumnDict
  // 继承公用配置
  common?: boolean
  // select 和 tree-select 组件是否开启虚拟列表
  virtualList?: boolean
  // 搜索默认值
  searchDefaultValue?: number | string | undefined | string[]
  // 搜索描述
  searchPlaceholder?: string
  // 编辑|创建 通用规则
  rules?: FieldRule | FieldRule[]
  // 创建时规则
  addRules?: FieldRule | FieldRule[]
  // 编辑时规则
  editRules?: FieldRule | FieldRule[]
  // 子表单数据
  children?: BasicColumn[]
  // formType: 'input-number' 时指定步长
  step?: number
  // 字段交互控制
  control?: (val, form) => any
  // city-linkage组件控制返回字段
  mode?: string
}
