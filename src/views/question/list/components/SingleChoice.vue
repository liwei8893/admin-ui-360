<template>
  <Render />
</template>

<script lang="tsx" setup>
import { Message } from '@arco-design/web-vue'
import { useVModel, useVModels } from '@vueuse/core'

interface QuesOptionItem {
  answer: string
  content: string
}

interface Props {
  quesOption: QuesOptionItem[]
  rightAnswer?: string
}

const props = withDefaults(defineProps<Props>(), {
  rightAnswer: 'A',
})

const emit = defineEmits<{
  (e: 'update:quesOption', modelValue: QuesOptionItem[]): void
  (e: 'update:rightAnswer', modelValue: string): void
}>()

const quesOption = useVModel(props, 'quesOption', emit)
const rightAnswer = useVModel(props, 'rightAnswer', emit)

const AToZ = (): string[] => {
  const tmp: string[] = []
  for (let i = 0; i < 26; i++)
    tmp.push(String.fromCharCode(65 + i))

  return tmp
}
const aToZ = AToZ()

const addType = () => {
  const answer = aToZ[quesOption.value.length]
  if (!answer)
    Message.error('添加失败,已经到最大选项数!')

  quesOption.value.push({
    answer: aToZ[quesOption.value.length],
    content: '',
  })
}

const removeDom = (item) => {
  return (
      <a-popconfirm content="确认删除此选项?" type="warning" onOk={() => removeType()}>
        <a-button type="primary">
          删除选项
        </a-button>
      </a-popconfirm>
  )
}
const removeType = () => {
  quesOption.value.pop()
}

const createDynamicForm = () => {
  return quesOption.value.map((item, index) => {
    const hasRemove = !['A', 'B'].includes(item.answer) && item.answer === quesOption.value.at(-1)?.answer
    const slotLabel = () => (<a-radio v-model={rightAnswer.value} value={item.answer}>{`选项[${item.answer}]`}</a-radio>)
    const slots = { label: slotLabel }
    return (<a-form-item v-slots={slots} key={index} field={item.answer}>
      <ma-editor id={`option${item.answer}`} v-model={quesOption.value[index].content}/>
      {hasRemove && removeDom(item)}
    </a-form-item>)
  })
}
const Render = () => {
  return (<div>
    {createDynamicForm()}
    <a-form-item>
      <a-button type="primary" onClick={() => addType()}>
        增加选项
      </a-button>
    </a-form-item>
  </div>)
}
</script>

<script lang="tsx">
export default { name: 'SingleChoice' }
</script>

<style scoped>

</style>
