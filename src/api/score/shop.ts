import { useHttp } from '@/composables/useHttp'
import type { BasicFetchResult } from '@/types/request.ts'

export interface ShopItem {
  id: number
  name: string
  price: number
  stock: number
  description: string
  image: string
  status: number
  create_time: string
  update_time: string
}

export default {

  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<ShopItem>>>('score/shop/index', { params })
  },

  save(data = {}) {
    return useHttp.Post('score/shop/save', data)
  },

  update(id, data = {}) {
    return useHttp.Put(`score/shop/update/${id}`, data)
  },

  read(data = {}) {
    return useHttp.Get<ResOptions<ShopItem>>('score/shop/read', { params: data })
  },

  deletes(data) {
    return useHttp.Delete('score/shop/delete', data)
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<ShopItem[]>>('score/shop/recycle', { params })
  },

  recoverys(data) {
    return useHttp.Put('score/shop/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete('score/shop/realDelete', data)
  },

}
