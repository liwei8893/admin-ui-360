import { defineStore } from 'pinia'
import commonApi from '@/api/common.js'

interface DictModel {
  id: number
  title: string
  key: string
}

interface DictState {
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
  courseTypeDict: DictModel[]
}
export const useDictStore = defineStore({
  id: 'app-dict',
  persist: true,
  state: (): DictState => ({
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
    courseTypeDict: [],
  }),
  getters: {
    getPlatformDict: (state): DictModel[] => state.platformDict,
    getGradeDict: (state): DictModel[] => state.gradeDict,
    getSubjectDict: (state): DictModel[] => state.subjectDict,
    getVipTypeDict: (state): DictModel[] => state.vipTypeDict,
    getUserTypeDict: (state): DictModel[] => state.userTypeDict,
    getStatusDict: (state): DictModel[] => state.statusDict,
    getOrderStatusDict: (state): DictModel[] => state.orderStatusDict,
    getPayTypeDict: (state): DictModel[] => state.payTypeDict,
    getCourseSignupDict: (state): DictModel[] => state.courseSignupDict,
    getCourseStatusDict: (state): DictModel[] => state.courseStatusDict,
    getCourseTypeDict: (state): DictModel[] => state.courseTypeDict,
  },
  actions: {
    async setPlatformDict() {
      const { data } = await commonApi.getPlatformSelect()
      this.platformDict = data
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
        'courseType',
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
      this.courseTypeDict = data.courseType
    },
    setAllDict() {
      this.setAll().then()
      this.setPlatformDict().then()
    },
  },
})
