import type { BasicFetchResult } from '@/types/request.ts'
import { useHttp } from '@/composables/useHttp'

export interface ModuleItem {
  id: number
  name: string
  title: string
  description: string
  version: string
  author: string
  status: number
  create_time: string
  update_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<ModuleItem>>>('setting/module/index', { params })
  },

  save(data = {}) {
    return useHttp.Put('setting/module/save', data)
  },

  deletes(data) {
    return useHttp.Delete('setting/module/delete', data)
  },

  install(data) {
    return useHttp.Put('setting/module/install', data)
  },

  modifyStatus(data = {}) {
    return useHttp.Post('setting/module/modifyStatus', data)
  },
}
