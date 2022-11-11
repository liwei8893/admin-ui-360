import role from './role'

const checkRole = (el, binding) => {
  const { value } = binding

  if (Array.isArray(value)) {
    if (value.length > 0) {
      let isHas = false
      value.forEach((item) => {
        isHas = role(item)
      })

      if (!isHas && el.parentNode)
        el.parentNode.removeChild(el)
    }
  }
  else {
    throw new TypeError('need role! Like v-role="[\'seo\', \'cfo\']"')
  }
}

export default {
  mounted(el, binding) {
    checkRole(el, binding)
  },
  updated(el, binding) {
    checkRole(el, binding)
  },
}
