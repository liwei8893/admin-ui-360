import type { BasicFetchResult } from '@/types/request.ts'
import { useHttp } from '@/composables/useHttp'

export interface CrontabItem {
  id: number
  name: string
  task: string
  expression: string
  status: number
  create_time: string
  update_time: string
}

export interface CrontabLogItem {
  id: number
  crontab_id: number
  name: string
  task: string
  expression: string
  status: number
  result: string
  create_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<CrontabItem>>>('setting/crontab/index', { params })
  },

  getLogPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<CrontabLogItem>>>('setting/crontab/logPageList', { params })
  },

  deleteLog(data) {
    return useHttp.Delete('setting/crontab/deleteCrontabLog', data)
  },

  run(data = {}) {
    return useHttp.Post('setting/crontab/run', data)
  },

  save(data = {}) {
    return useHttp.Post('setting/crontab/save', data)
  },

  deletes(data) {
    return useHttp.Delete('setting/crontab/delete', data)
  },

  update(id, params = {}) {
    return useHttp.Put(`setting/crontab/update/${id}`, params)
  },

  changeStatus(data = {}) {
    return useHttp.Put('setting/crontab/changeStatus', data)
  },

}
