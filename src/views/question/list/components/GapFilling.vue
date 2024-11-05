<script lang="tsx" setup>
import { useAToZ } from '@/views/question/list/hooks'
import { Message } from '@arco-design/web-vue'
import { useVModel } from '@vueuse/core'

interface QuesOptionItem {
  answer: string
  content: string
}

interface Props {
  quesOption: QuesOptionItem[]
  rightAnswer: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:quesOption', modelValue: QuesOptionItem[]): void
  (e: 'update:rightAnswer', modelValue: string): void
}>()

const quesOption = useVModel(props, 'quesOption', emit)
const rightAnswer = useVModel(props, 'rightAnswer', emit)
// 填空题答案默认1
rightAnswer.value = '1'

const aToZ = useAToZ()

function addDom() {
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

function createRemoveBtn() {
  const hasRemove = !['A'].includes(quesOption.value.at(-1)?.answer ?? 'A')

  return (
    hasRemove
    && (
      <a-popconfirm content="确认删除最后一项?" type="warning" onOk={() => quesOption.value.pop()}>
        <a-button type="primary" status="danger" v-slots={{ icon: () => <icon-delete /> }}>
          删除最后一项
        </a-button>
      </a-popconfirm>
    )
  )
}

const createAddBtn = () => <a-button type="primary" onClick={() => addDom()}>增加填空</a-button>

// 处理插槽
function handleSlots(item: QuesOptionItem, index: number) {
  const prependSlot = () => <span>{index + 1}</span>
  return { prepend: prependSlot }
}

function createGapAnswer() {
  return quesOption.value.map((item, index) => {
    const slots = handleSlots(item, index)
    return <a-input v-model={item.content} style={{ width: '220px' }} v-slots={slots} allow-clear placeholder="请输入答案"></a-input>
  })
}

function Render() {
  return (
    <a-form-item label="填空答案">
      <a-space wrap>
        {createGapAnswer()}
        {createAddBtn()}
        {createRemoveBtn()}
      </a-space>
    </a-form-item>
  )
}
</script>

<script lang="tsx">
export default { name: 'GapFilling' }
</script>

<template>
  <Render />
</template>

<style scoped>

</style>
