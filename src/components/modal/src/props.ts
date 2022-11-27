import type { PropType } from 'vue'

export const basicProps = {
  title: { type: String, default: '' },
  // 是否支持拖动
  draggable: { type: Boolean, default: true },
  visible: { type: Boolean },
  maskClosable: { type: Boolean, default: true },
  popupContainer: {
    type: [HTMLElement, String] as PropType<any>,
  },
  closeFunc: {
    type: [Function, Object] as PropType<any>,
    default: null,
  },
}
