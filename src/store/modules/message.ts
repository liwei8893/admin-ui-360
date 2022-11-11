import { defineStore } from 'pinia'

interface StateType {
  messageList: string[]
}
const defaultType = {
  messageList: [],
}

const useMessageStore = defineStore('message', {
  state: (): StateType => ({ ...defaultType }),

  getters: {
    appCurrentMessage(state) {
      return { ...state }
    },
  },

  actions: {
    updateMessage(partial) {
      this.$patch(partial)
    },
  },
})

export default useMessageStore
