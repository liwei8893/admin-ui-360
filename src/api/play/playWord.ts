import { request } from '@/libs/request'

/**
 * 单词游戏 API JS
 */

/**
 * 获取单词游戏分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'play/word/index',
    params,
  })
}

/**
 * 添加单词游戏
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'play/word/save',
    data,
  })
}

/**
 * 更新单词游戏数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `play/word/update/${id}`,
    data,
  })
}

/**
 * 读取单词游戏
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'play/word/read',
    data,
  })
}

/**
 * 单词游戏导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'play/word/export',
    responseType: 'blob',
    params,
  })
}

export interface WordDict {
  word: string
  uk: string
  uk_speech: string
  us: string
  us_speech: string
  trs: { pos?: string, tran: string }[]
}

export function getWordDict(params: { word: string }) {
  return request.get<WordDict>({
    url: 'play/word/getWordDict',
    params,
  })
}
export function getMaxId() {
  return request.get({
    url: 'play/word/getMaxId',
  })
}
