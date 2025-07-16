import { defineStore } from 'pinia'
import { isArray } from '@/utils'
import tool from '@/utils/tool'

export interface TagType {
  name: string
  title: string
  path: string
  affix?: boolean
  customTitle?: string
  query?: any
  fullPath?: string
}
interface StateType {
  tags: TagType[]
}
const defaultTag: TagType[] = [{ name: 'dashboard', title: '仪表盘', path: '/dashboard', affix: true }]

const localTags = tool.local.get('tags')

const useTagStore = defineStore('tag', {
  state: (): StateType => ({
    tags: (localTags && isArray(localTags) && localTags.length) ? localTags : defaultTag,
  }),

  getters: {
    currentTag(state) {
      return { ...state }
    },
  },

  actions: {

    addTag(tag: TagType) {
      const target = this.tags.find(item => item.path === tag.path)
      if (!target && tag.path)
        this.tags.push(tag)

      this.updateTagsToLocal()
    },

    removeTag(tag: TagType) {
      let index = 0
      this.tags.forEach((item, idx) => {
        if (item.path === tag.path && !item.affix) {
          if (this.tags[(idx + 1)])
            index = idx
          else if (idx > 0)
            index = idx - 1

          this.tags.splice(idx, 1)
        }
      })
      this.updateTagsToLocal()
      return this.tags[index]
    },

    updateTag(tag: TagType) {
      this.tags.forEach((item) => {
        if (item.path === tag.path)
          Object.assign(item, tag)
      })
      this.updateTagsToLocal()
    },

    updateTagTitle(path, title) {
      this.tags.forEach((item) => {
        if (item.path === path)
          item.customTitle = title
      })
      this.updateTagsToLocal()
    },

    updateTagsToLocal() {
      tool.local.set('tags', this.tags)
    },

    clearTags() {
      this.tags = defaultTag
      tool.local.set('tags', defaultTag)
    },
  },
})

export default useTagStore
