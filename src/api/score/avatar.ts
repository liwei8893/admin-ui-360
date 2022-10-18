import { request } from '@/utils/request.js'

export default {
  getList: (params = {}) =>
    request({
      url: 'score/avatar/index',
      method: 'get',
      params,
    }),
}
