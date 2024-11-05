<script lang="ts" setup>
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import GapFilling from '@/views/question/list/components/GapFilling.vue'
import MultipleChoice from '@/views/question/list/components/MultipleChoice.vue'
import { Message } from '@arco-design/web-vue'

defineOptions({ name: 'AiQuestionEdit' })

const emit = defineEmits(['success', 'close'])

const showModal = ref(false)

const dictStore = useDictStore()
const initForm = {
  // "title": "单选题", "key": "1"
  // "title": "多选题", "key": "2"
  // "title": "判断题", "key": "4"
  // "title": "问答题", "key": "5"
  // "title": "填空题", "key": "6"
  // 题型
  ques_type: '1',
  // 分类ID
  classify_id: undefined,
  // 年级ID
  grade_id: undefined,
  // 科目
  subject_id: undefined,
  // 标题
  ques_title: '',
  // 题干
  ques_stem: '',
  // 解析
  ques_analysis: '',
  // 难度
  ques_difficulty: 1,
  // 答案选项 jsonEncode [{"answer":"A","content":""}] ,问答题为空
  ques_option: [
    { answer: 'A', content: '' },
    { answer: 'B', content: '' },
  ],
  // 正确答案 单选A,多选A,B , 问答题为参考答案 , 填空题为规则1完全一致2仅顺序一致3仅供参考4未设置
  right_answer: '',
  // 状态
  status: '1',
}

const form = ref({ ...initForm })
const dictMap = reactive({
  ques_type: dictStore.getQuestionTypeDict,
  grade_id: dictStore.getGradeDict,
  subject_id: dictStore.getSubjectDict,
  ques_difficulty: [
    { title: '易', key: 1 },
    { title: '中', key: 2 },
    { title: '难', key: 3 },
  ],
  classify_id: [],
  status: dictStore.getStatusDict,
})
async function getClassifyTree() {
  const { data } = await useApi.ai.aiKnowsClassify.tree()
  dictMap.classify_id = data
}
getClassifyTree()

const isUpdate = ref(false)
const recordId = ref<number>()
const title = computed(() => isUpdate.value ? '编辑题目' : '新增题目')
function openModal(data?: Recordable) {
  showModal.value = true
  isUpdate.value = !!data
  form.value = { ...initForm }
  if (!data)
    return

  const record = { ...data.record }
  recordId.value = record.id
  if (record.ques_option)
    record.ques_option = JSON.parse(record.ques_option)

  form.value = record
}

const formRef = shallowRef()
async function handleOk() {
  const err = await formRef.value.validate()
  if (err)
    return

  console.log(form.value)
  if (isUpdate.value) {
    await useApi.question.exam.update(recordId.value, form.value)
    Message.success('更新成功!')
  }
  else {
    await useApi.question.exam.save(form.value)
    Message.success('新增成功!')
  }

  emit('success', {})
  onClose()
}

function onClose() {
  emit('close')
  showModal.value = false
}
defineExpose({
  openModal,
})
</script>

<template>
  <a-modal v-bind="$attrs" v-model:visible="showModal" fullscreen :esc-to-close="false" :title="title" @ok="handleOk" @cancel="onClose">
    <a-form ref="formRef" auto-label-width :model="form">
      <a-form-item label="题型" field="ques_type" :rules="[{ required: true, message: '请选择题型' }]">
        <a-radio-group v-model="form.ques_type">
          <a-radio v-for="item in dictMap.ques_type" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="年级" field="grade_id" :rules="[{ required: true, message: '请选择年级' }]">
        <a-radio-group v-model="form.grade_id">
          <a-radio v-for="item in dictMap.grade_id" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="科目" field="subject_id" :rules="[{ required: true, message: '请选择科目' }]">
        <a-radio-group v-model="form.subject_id">
          <a-radio v-for="item in dictMap.subject_id" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="分类" field="classify_id" :rules="[{ required: true, message: '请选择分类' }]">
        <a-tree-select
          v-model="form.classify_id" :data="dictMap.classify_id" :field-names="{
            key: 'value',
            title: 'label',
            children: 'children',
          }" placeholder="请选择分类" allow-search
        />
      </a-form-item>
      <a-form-item label="难度" field="ques_difficulty">
        <a-radio-group v-model="form.ques_difficulty">
          <a-radio v-for="item in dictMap.ques_difficulty" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="状态" field="status">
        <a-radio-group v-model="form.status">
          <a-radio v-for="item in dictMap.status" :key="item.key" :value="item.key">
            {{ item.title }}
          </a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="题目标题" field="ques_title">
        <a-input v-model="form.ques_title" placeholder="请输入题目标题" allow-clear />
      </a-form-item>
      <a-form-item label="题干" field="ques_stem" :rules="[{ required: true, message: '请输入题干' }]">
        <ma-editor id="ques_stem" v-model="form.ques_stem" :height="350" />
      </a-form-item>
      <!--   动态表单开始   -->
      <!--   单选题1 ,多选题2,判断题4  -->
      <MultipleChoice
        v-if="['1', '2', '4'].includes(form.ques_type)"
        v-model:ques-option="form.ques_option"
        v-model:right-answer="form.right_answer"
        :ques-type="form.ques_type"
      />
      <!--   问答题   -->
      <a-form-item v-if="form.ques_type === '5'" label="参考答案" field="ques_analysis">
        <ma-editor id="questionAnswer" v-model="form.right_answer" :height="350" />
      </a-form-item>
      <!--   填空题   -->
      <GapFilling
        v-if="form.ques_type === '6'"
        v-model:ques-option="form.ques_option"
        v-model:right-answer="form.right_answer"
      />
      <!--   动态表单结束   -->
      <a-form-item label="试题解析" field="ques_analysis">
        <ma-editor id="ques_analysis" v-model="form.ques_analysis" :height="350" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<style scoped>

</style>
