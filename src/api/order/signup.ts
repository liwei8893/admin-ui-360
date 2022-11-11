import { request } from '@/utils/request'

export const adminSave = data => request({ url: 'order/signup/adminSave', method: 'post', data })
