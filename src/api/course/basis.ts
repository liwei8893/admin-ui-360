import type { BasicFetchResult } from '@/types/request'

/**
 * 课时详情表 API
 */

export default {
  /**
   * 获取课时详情表分页列表
   */
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/basis/index', { params })
  },

  /**
   * 获取课时详情表选择列表
   */
  getSelectList(params = {}) {
    return useHttp.Get<ResOptions<Recordable[]>>('course/basis/list', { params })
  },

  /**
   * 添加课时详情表
   */
  save(data = {}) {
    return useHttp.Post<ResOptions>('course/basis/save', data)
  },

  /**
   * 更新课时详情表数据
   */
  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`course/basis/update/${id}`, data)
  },

  /**
   * 批量更新课时详情表
   */
  batchUpdate(data = {}) {
    return useHttp.Post<ResOptions>('course/basis/batchUpdate', data)
  },

  /**
   * 读取课时详情表详情
   */
  read(data = {}) {
    return useHttp.Get<ResOptions<Recordable>>('course/basis/read', data)
  },

  /**
   * 删除课时详情表
   */
  deletes(data) {
    return useHttp.Delete<ResOptions>('course/basis/delete', data)
  },

  /**
   * 从回收站获取课时详情表数据列表
   */
  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<Recordable[]>>('course/basis/recycle', { params })
  },

  /**
   * 恢复课时详情表数据
   */
  recoverys(data) {
    return useHttp.Put<ResOptions>('course/basis/recovery', data)
  },

  /**
   * 真实删除课时详情表（永久删除）
   */
  realDeletes(data) {
    return useHttp.Delete<ResOptions>('course/basis/realDelete', data)
  },

  /**
   * 更改课时详情表状态
   */
  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('course/basis/changeStatus', data)
  },

  /**
   * 更改课程状态
   */
  changeCourseStatus(data = {}) {
    return useHttp.Put<ResOptions>('course/basis/changeCourseStatus', data)
  },

  /**
   * 修改课时详情表数值数据
   */
  numberOperation(data = {}) {
    return useHttp.Put<ResOptions>('course/basis/numberOperation', data)
  },
}
