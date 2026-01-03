import type { BasicFetchResult } from '@/types/request'

interface DictTypeItem {
  id: number
  name: string
  code: string
  status: number
  create_time: string
  update_time: string
}

interface DictItem {
  id: number
  type_id: number
  name: string
  value: string
  status: number
  sort: number
  create_time: string
  update_time: string
}

export const dictType = {

  getTypeList(params = {}) {
    return useHttp.Get<ResOptions<DictTypeItem[]>>('system/dictType/index', { params })
  },

  getRecycleTypeList(params = {}) {
    return useHttp.Get<ResOptions<DictTypeItem[]>>('system/dictType/recycle', { params })
  },

  save(params = {}) {
    return useHttp.Post<ResOptions>('system/dictType/save', params)
  },

  deletes(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/dictType/delete', data)
  },

  recoverys(data: { ids: number[] }) {
    return useHttp.Put<ResOptions>('system/dictType/recovery', data)
  },

  realDelete(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/dictType/realDelete', data)
  },

  update(id: number, params = {}) {
    return useHttp.Put<ResOptions>(`system/dictType/update/${id}`, params)
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/dictType/changeStatus', data)
  },
}

export const dict = {
  getDict(code: string) {
    return useHttp.Get<ResOptions<DictItem[]>>(`system/dataDict/list?code=${code}`)
  },

  getDicts(codes: string[]) {
    return useHttp.Get<ResOptions>(`system/dataDict/lists?codes=${codes.join(',')}`)
  },

  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<DictItem>>>('system/dataDict/index', { params })
  },

  getRecyclePageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<DictItem>>>('system/dataDict/recycle', { params })
  },

  saveDictData(data = {}) {
    return useHttp.Post<ResOptions>('system/dataDict/save', data)
  },

  deletesDictData(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/dataDict/delete', data)
  },

  recoverysDictData(data: { ids: number[] }) {
    return useHttp.Put<ResOptions>('system/dataDict/recovery', data)
  },

  realDeletesDictData(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/dataDict/realDelete', data)
  },

  updateDictData(id: number, data = {}) {
    return useHttp.Put<ResOptions>(`system/dataDict/update/${id}`, data)
  },

  clearCache() {
    return useHttp.Post<ResOptions>('system/dataDict/clearCache')
  },

  numberOperation(data = {}) {
    return useHttp.Put<ResOptions>('system/dataDict/numberOperation', data)
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/dataDict/changeStatus', data)
  },
}
