import commonApi from '@/api/common'
import { defineStore } from 'pinia'

export interface DictModel {
  id: number
  title: string
  key: string
}
export type DictResult = DictModel[]
export interface DictEnhance extends DictResult {
  getItem: (key: string | number) => DictModel | undefined
  getTitle: (key: string | number) => string
}
export interface DictRes {
  upload_mode: DictEnhance
  subject: DictEnhance
  courseBasisType: DictEnhance
  attachment_type: DictEnhance
  api_data_type: DictEnhance
  request_mode: DictEnhance
  queue_produce_status: DictEnhance
  queue_consume_status: DictEnhance
  queue_msg_type: DictEnhance
  courseSignup: DictEnhance
  courseStatus: DictEnhance
  backend_notice_type: DictEnhance
  courseType: DictEnhance
  grade: DictEnhance
  vipType: DictEnhance
  userType: DictEnhance
  orderStatus: DictEnhance
  payType: DictEnhance
  questionSubject: DictEnhance
  questionType: DictEnhance
  month: DictEnhance
  season: DictEnhance
  userLevel: DictEnhance
  AfterSaleType: DictEnhance
  App: DictEnhance
  table_engine: DictEnhance
  data_status: DictEnhance
  dashboard: DictEnhance
  sex: DictEnhance
}

interface DictState {
  knowDict: DictModel[]
  platformDict: DictModel[]
  subjectDict: DictModel[]
  vipTypeDict: DictModel[]
  userTypeDict: DictModel[]
  statusDict: DictModel[]
  orderStatusDict: DictModel[]
  payTypeDict: DictModel[]
  courseSignupDict: DictModel[]
  courseStatusDict: DictModel[]
  courseBasisTypeDict: DictModel[]
  dict?: DictRes
}

// 缓存getItem
const dictCache = new Map<string, DictModel>()

export const useDictStore = defineStore('app-dict', {
  persist: true,
  state: (): DictState => ({
    knowDict: [],
    platformDict: [],
    subjectDict: [],
    vipTypeDict: [],
    userTypeDict: [],
    statusDict: [],
    orderStatusDict: [],
    payTypeDict: [],
    courseSignupDict: [],
    courseStatusDict: [],
    courseBasisTypeDict: [],
    dict: undefined,
  }),
  getters: {
    getDict: state => state.dict,
    getPlatformDict: (state): DictModel[] => state.platformDict,
    getKnowDict: (state): DictModel[] => state.knowDict,
    getSubjectDict: (state): DictModel[] => state.subjectDict,
    getVipTypeDict: (state): DictModel[] => state.vipTypeDict,
    getUserTypeDict: (state): DictModel[] => state.userTypeDict,
    getStatusDict: (state): DictModel[] => state.statusDict,
    getOrderStatusDict: (state): DictModel[] => state.orderStatusDict,
    getPayTypeDict: (state): DictModel[] => state.payTypeDict,
    getCourseSignupDict: (state): DictModel[] => state.courseSignupDict,
    getCourseStatusDict: (state): DictModel[] => state.courseStatusDict,
    getCourseBasisTypeDict: (state): DictModel[] => state.courseBasisTypeDict,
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
      const { data } = await commonApi.getDicts(['*'])
      this.subjectDict = data.subject
      this.vipTypeDict = data.vipType
      this.userTypeDict = data.userType
      this.statusDict = data.data_status
      this.orderStatusDict = data.orderStatus
      this.payTypeDict = data.payType
      this.courseSignupDict = data.courseSignup
      this.courseStatusDict = data.courseStatus
      this.courseBasisTypeDict = data.courseBasisType
      Object.keys(data).forEach((code) => {
        data[code].getItem = function (key: string | number): DictModel | undefined {
          const cacheKey = `${code}-${key}`
          if (dictCache.has(cacheKey))
            return dictCache.get(cacheKey)

          const result = this.find(item => String(item.key) === String(key))
          if (result)
            dictCache.set(cacheKey, result)

          return result
        }
        data[code].getTitle = function (key: string | number) {
          return this.getItem(key)?.title ?? ''
        }
      })
      this.dict = data
    },
    setAllDict() {
      this.setAll().then()
      this.setPlatformDict().then()
      this.setKnowDict().then()
    },
  },
})
