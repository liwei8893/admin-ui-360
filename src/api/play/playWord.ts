import { request } from '@/libs/request'

/**
 * 单词游戏 API
 */

/**
 * 获取单词游戏分页列表
 * @returns {Promise<BasicFetchResult<PlayWordItem>>} 返回分页数据列表，包含单词游戏数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'play/word/index',
    params,
  })
}

/**
 * 添加单词游戏
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的单词游戏数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'play/word/save',
    data,
  })
}

/**
 * 更新单词游戏数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `play/word/update/${id}`,
    data,
  })
}

/**
 * 读取单词游戏
 * @returns {Promise<ResOptions<PlayWordItem>>} 返回指定的单词游戏数据
 */
export function read(data = {}) {
  return request.get({
    url: 'play/word/read',
    data,
  })
}

/**
 * 单词游戏导出
 * @returns {Promise<Blob>} 返回导出的Excel文件blob
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'play/word/export',
    responseType: 'blob',
    params,
  })
}

/**
 * 单词字典数据接口
 */
export interface WordDict {
  /** 单词 */
  word: string
  /** 英式音标 */
  uk: string
  /** 英式发音URL */
  uk_speech: string
  /** 美式音标 */
  us: string
  /** 美式发音URL */
  us_speech: string
  /** 释义列表 */
  trs: { pos?: string, tran: string }[]
}

/**
 * 获取单词字典数据
 * @param params.word - 要查询的单词
 * @returns {Promise<ResOptions<WordDict>>} 返回单词的字典数据
 */
export function getWordDict(params: { word: string }) {
  return request.get<WordDict>({
    url: 'play/word/getWordDict',
    params,
  })
}

/**
 * 获取单词游戏最大ID
 * @returns {Promise<ResOptions<{maxId: number}>>} 返回当前最大ID
 */
export function getMaxId() {
  return request.get({
    url: 'play/word/getMaxId',
  })
}
