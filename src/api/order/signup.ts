import { request } from '@/utils/request'

export const adminSave = data => request({ url: 'order/signup/adminSave', method: 'post', data })
export const batchAdminSave = data => request({ url: 'order/signup/batchAdminSave', method: 'post', data })
