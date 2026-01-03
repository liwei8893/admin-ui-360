import type { BasicFetchResult } from '@/types/request.ts'

export interface QueueMessageItem {
  id: number
  sender_id: number
  receiver_id: number
  message_type: number
  content: string
  read_status: number
  created_at: string
}

export default {
  getReceiveList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<QueueMessageItem>>>('system/queueMessage/receiveList', { params })
  },

  getSendList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<QueueMessageItem>>>('system/queueMessage/sendList', { params })
  },

  getReceiveUser(params = {}) {
    return useHttp.Get<ResOptions>('system/queueMessage/getReceiveUser', { params })
  },

  deletes(data = {}) {
    return useHttp.Delete<ResOptions>('system/queueMessage/deletes', data)
  },

  updateReadStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/queueMessage/updateReadStatus', data)
  },

  sendPrivateMessage(data = {}) {
    return useHttp.Post<ResOptions>('system/queueMessage/sendPrivateMessage', data)
  },
}
