import type { BasicFetchResult } from '@/types/request.ts'
import { useHttp } from '@/composables/useHttp'

export interface GenerateItem {
  id: number
  table_name: string
  model_name: string
  module_name: string
  generate_type: number
  package_name: string
  create_time: string
  update_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<GenerateItem>>>('setting/code/index', { params })
  },

  deletes(data) {
    return useHttp.Delete('setting/code/delete', data)
  },

  update(data = {}) {
    return useHttp.Post('setting/code/update', data)
  },

  readTable(params = {}) {
    return useHttp.Get('setting/code/readTable', { params })
  },

  generateCode(data = {}) {
    return useHttp.Post('setting/code/generate', data)
  },

  loadTable(data = {}) {
    return useHttp.Post('setting/code/loadTable', data)
  },

  sync(data) {
    return useHttp.Put(`setting/code/sync/${data}`)
  },

  preview(params = {}) {
    return useHttp.Get('setting/code/preview', { params })
  },

  getTableColumns(params = {}) {
    return useHttp.Get('setting/code/getTableColumns', { params })
  },

  getModels() {
    return useHttp.Get<ResOptions<string[]>>('setting/code/models')
  },
}
