import { request } from '@/utils/request'

/**
 * 报名订单 API
 */

/**
 * 管理员保存报名信息
 * @param data - 报名数据
 * @returns {Promise<ResOptions>} 返回保存操作结果
 */
export const adminSave = data => request({ url: 'order/signup/adminSave', method: 'post', data })

/**
 * 批量管理员保存报名信息
 * @param data - 批量报名数据
 * @returns {Promise<ResOptions>} 返回批量保存操作结果
 */
export const batchAdminSave = data => request({ url: 'order/signup/batchAdminSave', method: 'post', data })
