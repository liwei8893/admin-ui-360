import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { isMobile } from '@/utils'

const dictStore = useDictStore()

export const SignupCrud: Readonly<BasicCrud> = {
  rowSelection: {
    showCheckedAll: false,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.signupConfig.getList,
  autoRequest: false,
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.withCourse = true
    params.withGrade = true
    params.select = 'id,day,price,sort,title,remark,real_year,chapter_count_auth,app'
    params.pageSize = 20
    params.type = 1
  },
  afterRequest: (data) => {
    data.forEach((item) => {
      item.real_year = Number(item.real_year)
    })
  },
  isDbClickEdit: false,
}
export const SignupColumns: Readonly<BasicColumn[]> = [
  {
    title: '标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 180,
    fixed: isMobile ? undefined : 'left',
  },
  {
    title: '关联课程',
    dataIndex: 'course_ids',
    formType: 'SelectCourse',
    width: 220,
    customRender: ({ record }) => {
      const tagData = record?.course_signup?.map(item => item.title) ?? []
      return tagData.join()
    },
  },
  {
    title: '价格',
    dataIndex: 'price',
    search: false,
    width: 110,
    customRender: ({ record }) => {
      return <A-Input-Number hide-button v-model={record.price}></A-Input-Number>
    },
  },
  {
    title: '有效期',
    dataIndex: 'day',
    search: false,
    width: 320,
  },
  {
    title: '章节权限',
    dataIndex: 'chapter_count_auth',
    search: false,
    width: 320,
  },
  {
    title: '报名年数',
    dataIndex: 'real_year',
    search: false,
    width: 120,
  },
  {
    title: '购买年级',
    dataIndex: 'grade',
    formType: 'select',
    search: false,
    width: 200,
    customRender: ({ record }) => {
      if (!record.grade?.length && record?.grade_signup) {
        record.grade = record.grade_signup.map(item => item.key)
        delete record.grade_signup
      }
      const gradeMap = [['1', '2', '5', '7', '9', '11'], ['14', '13', '12'], ['51']]
      const headerChange = (value: number[]) => {
        if (value.includes(1))
          record.grade = [...record.grade, ...gradeMap[0]]
        if (!value.includes(1))
          record.grade = [...record.grade].filter(item => !gradeMap[0].includes(item))
        if (value.includes(2))
          record.grade = [...record.grade, ...gradeMap[1]]
        if (!value.includes(2))
          record.grade = [...record.grade].filter(item => !gradeMap[1].includes(item))
        if (value.includes(3))
          record.grade = [...record.grade, ...gradeMap[2]]
        if (!value.includes(3))
          record.grade = [...record.grade].filter(item => !gradeMap[2].includes(item))
      }
      const slots = {
        header: () => {
          return (
            <div>
              <a-checkbox-group onChange={value => headerChange(value)}>
                <a-checkbox value={1}>小</a-checkbox>
                <a-checkbox value={2}>初</a-checkbox>
                <a-checkbox value={3}>高</a-checkbox>
              </a-checkbox-group>
            </div>
          )
        },
      }
      return (
        <A-Select v-model={record.grade} v-slots={slots} placeholder="请选择年级" multiple max-tag-count={1}>
          {['小学', '初中', '高中'].map((grade, index) => (
            <a-optgroup label={grade} key={grade}>
              {dictStore.getDict?.grade.filter(f => gradeMap[index].includes(f.key)).map(item => (
                <A-Option key={item.key} value={item.key}>{item.title}</A-Option>
              ))}
            </a-optgroup>
          ))}
        </A-Select>
      )
    },
  },
  {
    title: '购买科目',
    dataIndex: 'subject',
    formType: 'select',
    search: false,
    width: 190,
    customRender: ({ record }) => {
      return (
        <A-Select v-model={record.subject} placeholder="请选择科目" multiple max-tag-count={1}>
          {dictStore.getDict?.subject.map(item => (
            <A-Option key={item.key} value={item.key}>{item.title}</A-Option>
          ))}
        </A-Select>
      )
    },
  },
]
