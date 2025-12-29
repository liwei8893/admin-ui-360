import { request } from '@/utils/request'

/**
 * 定时任务 API
 */

export default {
  /**
   * 获取分页列表
   * @returns {Promise<BasicFetchResult<CrontabItem>>} 返回分页数据列表，包含定时任务数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'setting/crontab/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取任务日志列表
   * @returns {Promise<BasicFetchResult<CrontabLogItem>>} 返回分页数据列表，包含定时任务日志数据项
   */
  getLogPageList(params = {}) {
    return request({
      url: 'setting/crontab/logPageList',
      method: 'get',
      params,
    })
  },

  /**
   * 删除定时任务日志
   * @returns {Promise<ResOptions>} 返回删除日志操作结果
   */
  deleteLog(data) {
    return request({
      url: 'setting/crontab/deleteCrontabLog',
      method: 'delete',
      data,
    })
  },

  /**
   * 立刻执行一次定时任务
   * @returns {Promise<ResOptions>} 返回执行操作结果
   */
  run(data = {}) {
    return request({
      url: 'setting/crontab/run',
      method: 'post',
      data,
    })
  },

  /**
   * 添加定时任务
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的定时任务数据ID
   */
  save(data = {}) {
    return request({
      url: 'setting/crontab/save',
      method: 'post',
      data,
    })
  },

  /**
   * 删除定时任务
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'setting/crontab/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新定时任务数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, params = {}) {
    return request({
      url: `setting/crontab/update/${id}`,
      method: 'put',
      data: params,
    })
  },

  /**
   * 更改定时任务状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'setting/crontab/changeStatus',
      method: 'put',
      data,
    })
  },

}
