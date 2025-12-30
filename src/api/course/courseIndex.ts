import type { BasicFetchResult } from '@/types/request'

/**
 * 体验课管理 API
 */

export default {
  /**
   * 获取体验课管理分页列表
   */
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/exp/index', { params })
  },

  /**
   * 添加体验课管理
   */
  save(data = {}) {
    return useHttp.Post<ResOptions>('course/exp/save', data)
  },

  /**
   * 更新体验课管理数据
   */
  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`course/exp/update/${id}`, data)
  },

  /**
   * 读取体验课管理详情
   */
  read(data = {}) {
    return useHttp.Get<ResOptions<Recordable>>('course/exp/read', { params: data })
  },

  /**
   * 删除体验课管理
   */
  deletes(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('course/exp/delete', data)
  },
}
