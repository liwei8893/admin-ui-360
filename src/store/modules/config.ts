import { defineStore } from 'pinia'

interface StateType {
  site_name: string
  site_keywords: string
  site_desc: string
  site_record_number: string
  site_copyright: string
  site_storage_mode: string
  web_close: string
}
const defaultConfig = {
  site_name: 'HGYKAdmin',
  site_keywords: '',
  site_desc: '',
  site_record_number: '',
  site_copyright: '',
  site_storage_mode: '',
  web_close: '',
}

const useConfigStore = defineStore('config', {
  state: (): StateType => ({ ...defaultConfig }),

  getters: {
    appCurrentConfig(state) {
      return { ...state }
    },
  },

  actions: {
    updateSettings(partial) {
      this.$patch(partial)
    },
  },
})

export default useConfigStore
