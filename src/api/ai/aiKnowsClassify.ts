import { request } from '@/libs/request'

/**
 * 知识点分类 API JS
 */

/**
 * 获取知识点分类列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'ai/knowsClassify/index',
    params,
  })
}

/**
 * 获取知识点分类选择树
 * @returns
 */
export function tree() {
  return request.get({
    url: 'ai/knowsClassify/tree',
  })
}

/**
 * 添加知识点分类
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'ai/knowsClassify/save',
    data,
  })
}

/**
 * 更新知识点分类数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `ai/knowsClassify/update/${id}`,
    data,
  })
}

/**
 * 读取知识点分类
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'ai/knowsClassify/read',
    data,
  })
}

/**
 * 将知识点分类删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'ai/knowsClassify/delete',
    data,
  })
}

/**
 * 更改知识点分类数据
 * @returns
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'ai/knowsClassify/changeStatus',
    data,
  })
}
