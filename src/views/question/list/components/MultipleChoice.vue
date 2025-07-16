<script lang="tsx" setup>
import { Message } from '@arco-design/web-vue'
import { useVModel } from '@vueuse/core'
import { useAToZ } from '@/views/question/list/hooks'

interface QuesOptionItem {
  answer: string
  content: string
}

interface Props {
  quesOption: QuesOptionItem[]
  rightAnswer: string
  quesType: string
}

const props = withDefaults(defineProps<Props>(), {
  rightAnswer: 'A',
  quesType: '1',
})

const emit = defineEmits<{
  (e: 'update:quesOption', modelValue: QuesOptionItem[]): void
  (e: 'update:rightAnswer', modelValue: string): void
}>()

const quesOption = useVModel(props, 'quesOption', emit)
const rightAnswer = useVModel(props, 'rightAnswer', emit)

const aToZ = useAToZ()

function addType() {
  const answer = aToZ[quesOption.value.length]
  if (!answer) {
    Message.error('添加失败,已经到最大选项数!')
    return
  }

  quesOption.value.push({
    answer: aToZ[quesOption.value.length],
    content: '',
  })
}

function removeDom() {
  return (
    <a-popconfirm content="确认删除此选项?" type="warning" onOk={() => removeType()}>
      <a-button type="primary">
        删除选项
      </a-button>
    </a-popconfirm>
  )
}
function removeType() {
  quesOption.value.pop()
}

// 处理判断题
watch(() => props.quesType, (type) => {
  if (type === '4')
    handleJudge()
})
function handleJudge() {
  quesOption.value = quesOption.value.filter(item => ['A', 'B'].includes(item.answer))
}

// 处理多选
const multipleOption = reactive<{ [key: string]: boolean }>({})
function multipleChange(e, item: QuesOptionItem) {
  multipleOption[item.answer] = e
  const check = Object.keys(multipleOption).filter(key => multipleOption[key])
  rightAnswer.value = check.join()
}

// 处理插槽
function handleSlots(item: QuesOptionItem, index: number) {
  // 单选插槽,判断题插槽
  const singleLabel = () => (<a-radio v-model={rightAnswer.value} value={item.answer}>{`选项[${item.answer}]`}</a-radio>)
  // 多选插槽
  const multipleLabel = () => (<a-checkbox value={item.answer} onChange={e => multipleChange(e, item)}>{`选项[${item.answer}]`}</a-checkbox>)
  // 判断类型
  const slotLabel = ['1', '4'].includes(props.quesType) ? singleLabel : multipleLabel
  return { label: slotLabel }
}

function createDynamicForm() {
  return quesOption.value.map((item, index) => {
    const hasRemove = !['A', 'B'].includes(item.answer) && item.answer === quesOption.value.at(-1)?.answer
    const slots = handleSlots(item, index)
    return (
      <a-form-item v-slots={slots} key={index} field={item.answer}>
        <ma-editor id={`option${item.answer}`} v-model={quesOption.value[index].content} height={350} />
        {hasRemove && removeDom()}
      </a-form-item>
    )
  })
}
function createAddBtn() {
  const hasJudge = props.quesType !== '4'
  const btn = (
    <a-form-item>
      <a-button type="primary" onClick={() => addType()}>
        增加选项
      </a-button>
    </a-form-item>
  )
  return hasJudge && btn
}

function Render() {
  return (
    <div>
      {createDynamicForm()}
      {createAddBtn()}
    </div>
  )
}
</script>

<script lang="tsx">
export default { name: 'MultipleChoice' }
</script>

<template>
  <Render />
</template>

<style scoped>

</style>
