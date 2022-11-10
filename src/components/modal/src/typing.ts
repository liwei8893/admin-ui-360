import type { CSSProperties, ComputedRef, StyleValue } from 'vue'

// modal组件实例
export interface ModalInstance {
  setModalProps: (props: Partial<ModalProps>) => void
  emitVisible?: (visible: boolean, uid: number) => void
}
// 注册方法
export type RegisterFn = (drawerInstance: ModalInstance, uuid: string) => void

export interface ReturnMethods extends ModalInstance {
  openModal: <T = any>(visible?: boolean, data?: T, openOnSet?: boolean) => void
  closeModal: () => void
  getVisible?: ComputedRef<boolean>
}
export type UseModalReturnType = [RegisterFn, ReturnMethods]

export interface ReturnInnerMethods extends ModalInstance {
  closeModal: () => void
  changeOkLoading: (loading: boolean) => void
  getVisible?: ComputedRef<boolean>
}
export type UseModalInnerReturnType = [RegisterFn, ReturnInnerMethods]

export interface ModalProps {
  // 关闭之前回调
  closeFunc?: () => Promise<any>
  // 对话框是否可见 visible (v-model)
  visible?: boolean
  // 对话框的宽度，不设置的情况下会使用样式中的宽度值
  width?: number | string
  // 对话框的距离顶部的高度，居中显示开启的情况下不生效
  top?: number | string
  // 是否显示遮罩层
  mask?: boolean
  // 标题
  title?: string
  // 标题的水平对齐方向
  titleAlign?: 'start' | 'center'
  // 对话框是否居中显示
  alignCenter?: boolean
  // 关闭时是否卸载节点
  unmountOnClose?: boolean
  // 是否点击遮罩层可以关闭对话框
  maskClosable?: boolean
  // 是否隐藏取消按钮
  hideCancel?: boolean
  // 是否开启简单模式
  simple?: boolean
  // 是否显示关闭按钮
  closable?: boolean
  // 确认按钮的内容
  okText?: string
  // 取消按钮的内容
  cancelText?: string
  // 确认按钮是否为加载中状态
  okLoading?: boolean
  // 确认按钮的Props
  okButtonProps?: object
  // 取消按钮的Props
  cancelButtonProps?: object
  // 是否展示页脚部分
  footer?: boolean
  // 对话框是否挂载在 body 元素下
  renderToBody?: boolean
  // 弹出框的挂载容器
  popupContainer?: string | HTMLElement
  // 蒙层的样式
  maskStyle?: CSSProperties
  // 对话框的类名
  modalClass?: string | any[]
  // 对话框的样式
  modalStyle?: CSSProperties
  // 触发 ok 事件前的回调函数。如果返回 false 则不会触发后续事件，也可使用 done 进行异步关闭。
  onBeforeOk?: (done: (closed: boolean) => void) => void | boolean
  // 触发 cancel 事件前的回调函数。如果返回 false 则不会触发后续事件。
  onBeforeCancel?: () => boolean
  // 是否支持 ESC 键关闭对话框
  escToClose?: boolean
  // 是否支持拖动
  draggable?: boolean
  // 是否开启全屏
  fullscreen?: boolean
  // 遮罩层动画名字
  maskAnimationName?: string
  // 对话框动画名字
  modalAnimationName?: string
  // 对话框内容部分的类名
  bodyClass?: string | any[]
  // 对话框内容部分的样式
  bodyStyle?: StyleValue
}
