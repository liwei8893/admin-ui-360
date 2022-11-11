import { defineStore } from 'pinia'
import type { RouteLocationNormalizedLoaded } from 'vue-router'

interface StateType {
  iframes: RouteLocationNormalizedLoaded[]
  name: string | null
  show: boolean
}
const useIframeStore = defineStore('iframe', {
  state: (): StateType => ({
    iframes: [],
    name: null,
    show: true,
  }),

  getters: {
    currentIframe(state) {
      return { ...state }
    },
  },

  actions: {

    addIframe(component: RouteLocationNormalizedLoaded) {
      if (!this.iframes.includes(component))
        this.iframes.push(component)
    },

    removeIframe(component) {
      const idx = this.iframes.indexOf(component)
      if (idx !== -1)
        this.iframes.splice(idx, 1)
    },

    display() { this.show = true },

    hidden() { this.show = false },

    setName(name) { this.name = name },

    clearIframe() { this.iframes = [] },
  },
})

export default useIframeStore
