import type { BasicFetchResult } from '@/types/request'

export interface PlayWordItem {
  id: number
  word: string
  uk: string
  us: string
  trs: string
  create_time: string
  update_time: string
}

export interface WordDict {
  word: string
  uk: string
  uk_speech: string
  us: string
  us_speech: string
  trs: { pos?: string, tran: string }[]
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<PlayWordItem>>>('play/word/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('play/word/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`play/word/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<PlayWordItem>>('play/word/read', data)
}

export function getWordDict(params: { word: string }) {
  return useHttp.Get<ResOptions<WordDict>>('play/word/getWordDict', { params })
}

export function getMaxId() {
  return useHttp.Get<ResOptions<{ maxId: number }>>('play/word/getMaxId')
}
