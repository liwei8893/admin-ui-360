<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <a-form ref="formRef" auto-label-width :model="form">
      <a-form-item label="题型" field="ques_type" :rules="[{ required: true, message: '请选择题型' }]">
        <a-select v-model="form.ques_type" placeholder="请选择题型" @change="onTypeChange">
          <a-option v-for="item in dictMap.ques_type" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="分类" field="channel" :rules="[{ required: true, message: '请选择分类' }]">
        <a-select v-model="form.channel" placeholder="请选择分类">
          <a-option v-for="item in dictMap.channel" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="关联题库" field="knows_id" :rules="[{ required: true, message: '请选择关联题库' }]">
        <a-select v-model="form.knows_id" placeholder="请选择关联题库" allow-search>
          <a-option v-for="item in dictMap.knows_id" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="关联科目" field="classify_id" :rules="[{ required: true, message: '请选择关联科目' }]">
        <a-select v-model="form.classify_id" placeholder="请选择关联科目" allow-search>
          <a-option v-for="item in dictMap.classify_id" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="题目标题" field="ques_title" :rules="[{ required: true, message: '请输入题目标题' }]">
        <a-input v-model="form.ques_title" placeholder="请输入题目标题" allow-clear />
      </a-form-item>
      <a-form-item label="题干" field="ques_stem" :rules="[{ required: true, message: '请输入题干' }]">
        <ma-editor id="ques_stem" v-model="form.ques_stem" />
      </a-form-item>
      <!--   动态表单   -->
      <!--   单选题1   -->
      <SingleChoice v-model:ques-option="form.ques_option" v-model:right-answer="form.right_answer" />
      <!--   动态表单结束   -->
      <a-form-item label="试题解析" field="ques_analysis">
        <ma-editor id="ques_analysis" v-model="form.ques_analysis" />
      </a-form-item>
      <a-form-item label="知识点标签" field="tag">
        <SelectTag v-model="form.tag" />
      </a-form-item>
      <a-form-item label="难度" field="ques_difficulty">
        <a-radio-group v-model="form.ques_difficulty">
          <a-radio v-for="item in dictMap.ques_difficulty" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-radio>
        </a-radio-group>
      </a-form-item>
    </a-form>
  </BasicModal>
</template>

<script lang="ts" setup>
import SelectTag from '@cps/basic-select/src/SelectTag.vue'
import { BasicModal, useModalInner } from '@cps/modal'
import { Message } from '@arco-design/web-vue'
import SingleChoice from '@/views/question/list/components/SingleChoice.vue'
import { useDictStore } from '@/store'

const emit = defineEmits(['success', 'register'])
const dictStore = useDictStore()
const initForm = {
  // "title": "单选题", "key": "1"
  // "title": "多选题", "key": "2"
  // "title": "判断题", "key": "4"
  // "title": "问答题", "key": "5"
  // "title": "填空题", "key": "6"
  // "title": "组合题", "key": "7"
  // 题型
  ques_type: '1',
  // 题目分类
  channel: 1,
  // 题库
  knows_id: undefined,
  // 科目
  classify_id: undefined,
  // 标题
  ques_title: '',
  // 题干
  ques_stem: '',
  // 解析
  ques_analysis: '',
  // 知识点标签
  tag: [],
  // 难度
  ques_difficulty: 1,
  // 答案选项 jsonEncode [{"answer":"A","content":""}] ,问答题为空
  ques_option: [
    { answer: 'A', content: '' },
    { answer: 'B', content: '' },
  ],
  // 正确答案 单选A,多选A,B , 问答题为参考答案 , 填空题为规则1完全一致2仅顺序一致3仅供参考4未设置
  right_answer: '',
}
const AToZ = (): string[] => {
  const tmp: string[] = []
  for (let i = 0; i < 25; i++)
    tmp.push(String.fromCharCode(65 + i))

  return tmp
}
const aToZ = AToZ()
const form = ref({ ...initForm })
const dictMap = reactive({
  ques_type: dictStore.getQuestionTypeDict,
  channel: [
    { title: '每日一题', key: 1 },
    { title: '测一测', key: 2 },
  ],
  knows_id: dictStore.getKnowDict,
  classify_id: dictStore.getQuestionSubjectDict,
  ques_difficulty: [
    { title: '易', key: 1 },
    { title: '中', key: 2 },
    { title: '难', key: 3 },
  ],
})

// 选择题
const addType1 = () => {
  form.value.ques_option.push({ answer: aToZ[form.value.ques_option.length], content: '' })
}
const removeType1 = (option) => {
  form.value.ques_option.pop()
}

const onTypeChange = (type) => {
  console.log(type)
}

const [registerModal, { setModalProps, closeModal }] = useModalInner()
onMounted(() => {
  setModalProps({ fullscreen: true, title: '新增题目', escToClose: false })
})

const formRef = shallowRef()
const handleOk = async () => {
  console.log(form.value)
  Message.success('提交')
  const err = await formRef.value.validate()
  if (err)
    return
  // closeModal()
  emit('success', {})
}
</script>

<script lang="ts">
export default { name: 'QuestionAddModal' }
</script>

<style scoped>

</style>
