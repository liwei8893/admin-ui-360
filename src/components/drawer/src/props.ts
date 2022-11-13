import type { PropType } from 'vue'

export const basicProps = {
  visible: { type: Boolean },
  isDetail: { type: Boolean },
  title: { type: String, default: '' },
  placement: { type: String, default: 'right' },
  mask: { type: Boolean, default: true },
  maskClosable: { type: Boolean, default: true },
  closable: { type: Boolean, default: true },
  okText: { type: String },
  cancelText: { type: String },
  loadingText: { type: String },
  okLoading: { type: Boolean, default: false },
  okButtonProps: { type: Object },
  cancelButtonProps: { type: Object },
  unmountOnClose: { type: Boolean, default: false },
  width: { type: [Number, String] },
  height: { type: [Number, String] },
  popupContainer: { type: [HTMLElement, String] },

  showDetailBack: { type: Boolean, default: true },
  loading: { type: Boolean },
  confirmLoading: { type: Boolean },
  getContainer: {
    type: [Object, String] as PropType<any>,
  },
  closeFunc: {
    type: [Function, Object] as PropType<any>,
    default: null,
  },
  destroyOnClose: { type: Boolean },
}
