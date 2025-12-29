import { get } from 'lodash-es'

export function handlerProps(allowType, item, tmpArr) {
  let data: any = []
  const tran = {}
  const colors = {}
  if (allowType.includes(item.formType)) {
    data = tmpArr.map((dicItem) => {
      const label = get(dicItem, (item.dict.props && item.dict.props.label) || 'label')
      const tmp = get(dicItem, (item.dict.props && item.dict.props.value) || 'value')
      const value = typeof tmp == 'boolean' ? `${tmp}` : tmp
      colors[value] = item.dict.tagColors && (item.dict.tagColors[value] || undefined)
      tran[value] = label
      return { label, value }
    })
  }
  else {
    data = tmpArr
  }
  data.tran = tran
  data.colors = colors
  return data
}
