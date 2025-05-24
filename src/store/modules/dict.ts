import type { SelectOptionData } from '@arco-design/web-vue'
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
  toOption: () => SelectOptionData[]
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
  CustomerIdentity: DictEnhance
  CustomerLevel: DictEnhance
  CustomerSource: DictEnhance
  CRMShopCategory: DictEnhance
  CRMOrderStatus: DictEnhance
  CRMTaskType: DictEnhance
  CRMUserGroup: DictEnhance
}

interface DictState {
  knowDict: DictModel[]
  platformDict: DictModel[]
  dict?: DictRes
}

// 缓存getItem
const dictCache = new Map<string, DictModel>()

export const useDictStore = defineStore('app-dict', {
  persist: true,
  state: (): DictState => ({
    knowDict: [],
    platformDict: [],
    dict: undefined,
  }),
  getters: {
    getDict: state => state.dict,
    getPlatformDict: (state): DictModel[] => state.platformDict,
    getKnowDict: (state): DictModel[] => state.knowDict,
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
        data[code].toOption = function () {
          return this.map(item => ({
            label: item.title,
            value: item.key,
          }))
        }
      })
      this.dict = data
    },
    setAllDict() {
      this.setPlatformDict().then()
      this.setKnowDict().then()
    },
  },
})
