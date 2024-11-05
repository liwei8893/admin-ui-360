import { defineComponent } from 'vue'

export default defineComponent({
  name: 'CustomRender',
  props: {
    record: Object,
    customRender: {
      type: Function,
      default: () => {
        return () => {}
      },
    },
    rowIndex: Number,
    column: {
      type: Object,
      default: null,
    },
  },
  render() {
    return this.customRender({ record: this.record, column: this.column, rowIndex: this.rowIndex })
  },
})
