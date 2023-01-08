import { get } from 'lodash-es'

export const handlerProps = (allowType, item, tmpArr) => {
  let data = []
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
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  data.tran = tran
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  data.colors = colors
  return data
}
