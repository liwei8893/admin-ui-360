import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import { useAppStore } from './modules/app'
import useConfigStore from './modules/config'
import { useDictStore } from './modules/dict'
import useDocStore from './modules/doc'
import useIframeStore from './modules/iframe'
import useKeepAliveStore from './modules/keepAlive'
import useMessageStore from './modules/message'
import useTagStore from './modules/tag'
import useUserStore from './modules/user'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
export const useAppStoreWithOut = () => useAppStore(pinia)
export {
  useAppStore,
  useConfigStore,
  useDictStore,
  useDocStore,
  useIframeStore,
  useKeepAliveStore,
  useMessageStore,
  useTagStore,
  useUserStore,
}
export default pinia
