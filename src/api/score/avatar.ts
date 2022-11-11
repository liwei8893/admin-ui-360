import { request } from '@/utils/request'

export default {
  getList: (params = {}) =>
    request({
      url: 'score/avatar/index',
      method: 'get',
      params,
    }),
}
