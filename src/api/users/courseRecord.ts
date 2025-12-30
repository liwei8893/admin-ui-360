import type { BasicFetchResult } from '@/types/request.ts'

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('users/userCourseRecord/index', { params })
  },

  read(data = {}) {
    return useHttp.Get<ResOptions<Recordable>>('users/userCourseRecord/read', { params: data })
  },
}
