import commonApi from '@/api/common'
import { defineStore } from 'pinia'

export interface DictModel {
  id: number
  title: string
  key: string
}

interface DictState {
  [key: string]: DictModel[]
  knowDict: DictModel[]
  platformDict: DictModel[]
  gradeDict: DictModel[]
  subjectDict: DictModel[]
  vipTypeDict: DictModel[]
  userTypeDict: DictModel[]
  statusDict: DictModel[]
  orderStatusDict: DictModel[]
  payTypeDict: DictModel[]
  courseSignupDict: DictModel[]
  courseStatusDict: DictModel[]
  courseBasisTypeDict: DictModel[]
  questionType: DictModel[]
  questionSubject: DictModel[]
  attachmentType: DictModel[]
  season: DictModel[]
  App: DictModel[]
}
export const useDictStore = defineStore('app-dict', {
  persist: true,
  state: (): DictState => ({
    knowDict: [],
    platformDict: [],
    gradeDict: [],
    subjectDict: [],
    vipTypeDict: [],
    userTypeDict: [],
    statusDict: [],
    orderStatusDict: [],
    payTypeDict: [],
    courseSignupDict: [],
    courseStatusDict: [],
    courseBasisTypeDict: [],
    questionType: [],
    questionSubject: [],
    attachmentType: [],
    season: [],
    App: [],
  }),
  getters: {
    getPlatformDict: (state): DictModel[] => state.platformDict,
    getKnowDict: (state): DictModel[] => state.knowDict,
    getGradeDict: (state): DictModel[] => state.gradeDict,
    getSubjectDict: (state): DictModel[] => state.subjectDict,
    getVipTypeDict: (state): DictModel[] => state.vipTypeDict,
    getUserTypeDict: (state): DictModel[] => state.userTypeDict,
    getStatusDict: (state): DictModel[] => state.statusDict,
    getOrderStatusDict: (state): DictModel[] => state.orderStatusDict,
    getPayTypeDict: (state): DictModel[] => state.payTypeDict,
    getCourseSignupDict: (state): DictModel[] => state.courseSignupDict,
    getCourseStatusDict: (state): DictModel[] => state.courseStatusDict,
    getCourseBasisTypeDict: (state): DictModel[] => state.courseBasisTypeDict,
    getQuestionTypeDict: (state): DictModel[] => state.questionType,
    getQuestionSubjectDict: (state): DictModel[] => state.questionSubject,
    getAttachmentTypeDict: (state): DictModel[] => state.attachmentType,
    getSeasonDict: (state): DictModel[] => state.season,
    getAppDict: (state): DictModel[] => state.App,
  },
  actions: {
    async setPlatformDict() {
      const { data } = await commonApi.getPlatformSelect()
      this.platformDict = data
    },
    async setKnowDict() {
      const { data } = await commonApi.getKnowSelect()
      this.knowDict = data
    },
    async setAll() {
      const { data } = await commonApi.getDicts([
        'grade',
        'subject',
        'vipType',
        'userType',
        'data_status',
        'orderStatus',
        'payType',
        'courseSignup',
        'courseStatus',
        'courseBasisType',
        'questionType',
        'questionSubject',
        'attachment_type',
        'season',
        'App',
      ])
      this.gradeDict = data.grade
      this.subjectDict = data.subject
      this.vipTypeDict = data.vipType
      this.userTypeDict = data.userType
      this.statusDict = data.data_status
      this.orderStatusDict = data.orderStatus
      this.payTypeDict = data.payType
      this.courseSignupDict = data.courseSignup
      this.courseStatusDict = data.courseStatus
      this.courseBasisTypeDict = data.courseBasisType
      this.questionType = data.questionType
      this.questionSubject = data.questionSubject
      this.attachmentType = data.attachment_type
      this.season = data.season
      this.App = data.App
    },
    setAllDict() {
      this.setAll().then()
      this.setPlatformDict().then()
      this.setKnowDict().then()
    },
  },
})
