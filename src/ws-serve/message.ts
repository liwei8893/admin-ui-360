import tool from '@/utils/tool'
import Wsocket from '@/utils/Wsocket'

class Message {
  ws?: Wsocket

  timer: Nullable<IntervalHandle> = null

  interval = 10 * 1000

  constructor() {
    this.ws = new Wsocket(
      `${import.meta.env.VITE_APP_WS_URL}?token=${tool.local.get('token')}`,
      {
        // eslint-disable-next-line no-console
        onOpen: () => { console.log('已成功连接到消息服务器...') },
        onError: () => {
          this.ws = undefined
          console.warn('未成功连接到消息服务器...')
        },
        onClose: () => {
          this.ws = undefined
          console.warn('与消息服务器断开...')
        },
      },
    )

    this.ws.heartbeat.openHeartbeat = false
  }

  getMessage() {
    this.timer = setInterval(() => {
      this.ws && this.ws.send({ event: 'get_unread_message' })
    }, this.interval)
  }

  connection() {
    this.ws?.connection()
  }
}

export default Message
