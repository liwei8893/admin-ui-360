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
  vipTypeDict: DictModel[]
  userTypeDict: DictModel[]
  statusDict: DictModel[]
  orderStatusDict: DictModel[]
  payTypeDict: DictModel[]
}
export const useDictStore = defineStore({
  id: 'app-dict',
  persist: true,
  state: (): DictState => ({
    platformDict: [],
    gradeDict: [],
    vipTypeDict: [],
    userTypeDict: [],
    statusDict: [],
    orderStatusDict: [],
    payTypeDict: [],
  }),
  getters: {
    getPlatformDict(): DictModel[] {
      return this.platformDict
    },
    getGradeDict(): DictModel[] {
      return this.gradeDict
    },
    getVipTypeDict(): DictModel[] {
      return this.vipTypeDict
    },
    getUserTypeDict(): DictModel[] {
      return this.userTypeDict
    },
    getStatusDict(): DictModel[] {
      return this.statusDict
    },
    getOrderStatusDict(): DictModel[] {
      return this.orderStatusDict
    },
    getPayTypeDict(): DictModel[] {
      return this.payTypeDict
    },
  },
  actions: {
    async setPlatformDict() {
      const { data } = await commonApi.getPlatformSelect()
      this.platformDict = data
    },
    async setGradeDict() {
      const { data } = await commonApi.getDict('grade')
      this.gradeDict = data
    },
    async setVipTypeDict() {
      const { data } = await commonApi.getDict('vipType')
      this.vipTypeDict = data
    },
    async setUserTypeDict() {
      const { data } = await commonApi.getDict('userType')
      this.userTypeDict = data
    },
    async setStatusDict() {
      const { data } = await commonApi.getDict('data_status')
      this.statusDict = data
    },
    async setOrderStatusDict() {
      const { data } = await commonApi.getDict('orderStatus')
      this.orderStatusDict = data
    },
    async setPayTypeDict() {
      const { data } = await commonApi.getDict('payType')
      this.payTypeDict = data
    },
    setAllDict() {
      this.setPlatformDict().then()
      this.setGradeDict().then()
      this.setVipTypeDict().then()
      this.setUserTypeDict().then()
      this.setStatusDict().then()
      this.setOrderStatusDict().then()
      this.setPayTypeDict().then()
    },
  },
})
