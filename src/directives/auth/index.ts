import auth from './auth'

const checkAuth = (el, binding) => {
  const { value } = binding

  if (Array.isArray(value)) {
    if (value.length > 0) {
      let isHas = false
      value.forEach((item) => {
        isHas = auth(item)
      })

      if (!isHas && el.parentNode)
        el.parentNode.removeChild(el)
    }
  }
  else {
    throw new TypeError('need permission! Like v-auth="[\'admin\',\'user\']"')
  }
}

export default {
  mounted(el, binding) {
    checkAuth(el, binding)
  },
  updated(el, binding) {
    checkAuth(el, binding)
  },
}
