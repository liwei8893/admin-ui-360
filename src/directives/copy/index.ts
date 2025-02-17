import { copy as cp } from '@/utils/common.js'

function copy(el, binding) {
  const { value } = binding
  el.addEventListener('click', async () => {
    if (value && value !== '') {
      await cp(value)
    }
    else {
      throw new Error('need for copy content! Like v-copy="Hello World"')
    }
  })
}

export default {
  mounted(el, binding) {
    copy(el, binding)
  },
  updated(el, binding) {
    copy(el, binding)
  },
}
