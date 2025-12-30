import type { BasicFetchResult } from '@/types/request.ts'

export default {
  changeOrderToUser(data) {
    return useHttp.Post<ResOptions>('order/changeOrderToUser', data)
  },

  changeOrderToRefund(data) {
    return useHttp.Post<ResOptions>('order/changeOrderToRefund', data)
  },

  batchChangeOrderToRefund(data) {
    return useHttp.Post<ResOptions>('order/batchChangeOrderToRefund', data)
  },

  changeOrderToCourse(data) {
    return useHttp.Post<ResOptions>('order/changeOrderToCourse', data)
  },

  changeOrderToNormal(data) {
    return useHttp.Post<ResOptions>('order/changeOrderToNormal', data)
  },

  changeOrderToPause(data) {
    return useHttp.Post<ResOptions>('order/changeOrderToPause', data)
  },

  changeOrderToDelete(data) {
    return useHttp.Post<ResOptions>('order/changeOrderToDelete', data)
  },

  editOrder(data) {
    return useHttp.Post<ResOptions>('order/editOrder', data)
  },

  editRenew(data) {
    return useHttp.Post<ResOptions>('order/editRenew', data)
  },

  deleteRenew(data) {
    return useHttp.Delete<ResOptions>('order/deleteRenew', data)
  },

  changeEndDate(data) {
    return useHttp.Post<ResOptions>('order/changeEndDate', data)
  },

  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('order/list/index', { params })
  },

  save(data = {}) {
    return useHttp.Post<ResOptions>('order/list/save', data)
  },

  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`order/list/update/${id}`, data)
  },

  read(data = {}) {
    return useHttp.Get<ResOptions<Recordable>>('order/list/read', { ...data })
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('order/list/delete', data)
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<Recordable[]>>('order/list/recycle', { params })
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('order/list/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('order/list/realDelete', data)
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('order/list/changeStatus', data)
  },

  numberOperation(data = {}) {
    return useHttp.Put<ResOptions>('order/list/numberOperation', data)
  },
}
