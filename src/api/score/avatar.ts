import { request } from '@/utils/request'

/**
 * 头像积分 API
 */

export default {
  /**
   * 获取头像积分分页列表
   * @returns {Promise<BasicFetchResult<AvatarItem>>} 返回分页数据列表，包含头像积分数据项
   */
  getList: (params = {}) =>
    request({
      url: 'score/avatar/index',
      method: 'get',
      params,
    }),
}
