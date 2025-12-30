import type { BasicFetchResult } from '@/types/request.ts'
import { useHttp } from '@/composables/useHttp'

export interface ConfigItem {
  id: number
  group_id: number
  key: string
  value: string
  type: string
  description: string
  create_time: string
  update_time: string
}

export interface ConfigGroupItem {
  id: number
  name: string
  code: string
  sort: number
  create_time: string
  update_time: string
}

export default {

  getConfigList(params) {
    return useHttp.Get<ResOptions<BasicFetchResult<ConfigItem>>>('setting/config/index', { params })
  },

  clearCache(data = {}) {
    return useHttp.Post('setting/config/clearCache', data)
  },

  delete(data) {
    return useHttp.Delete('setting/config/delete', data)
  },

  save(data = {}) {
    return useHttp.Post('setting/config/save', data)
  },

  update(_key = '', data = {}) {
    return useHttp.Post('setting/config/update', data)
  },

  updateByKeys(data) {
    return useHttp.Post('setting/config/updateByKeys', data)
  },

  getConfigGroupList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<ConfigGroupItem>>>('setting/configGroup/index', { params })
  },

  saveConfigGroup(data = {}) {
    return useHttp.Post('setting/configGroup/save', data)
  },

  /**
   * 更新配置组
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  updateConfigGroup(data = {}) {
    return useHttp.Post('setting/configGroup/update', data)
  },

  /**
   * 删除配置组
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deleteConfigGroup(data = {}) {
    return useHttp.Delete('setting/configGroup/delete', data)
  },
}
