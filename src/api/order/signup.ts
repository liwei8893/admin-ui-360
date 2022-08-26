import { request } from '@/utils/request.js'

export const adminSave = data => request({ url: 'order/signup/adminSave', method: 'post', data })
