import type { RouteLocationNormalizedLoaded } from 'vue-router'

import { unref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useTitle as _useTitle } from '@vueuse/core'

/**
 * Listening to page changes and dynamically changing site titles
 */
export const useTitle = (
  title: string,
  preventHandler: (
    route: RouteLocationNormalizedLoaded,
  ) => Promise<boolean> | boolean,
) => {
  const { currentRoute } = useRouter()

  const pageTitle = _useTitle()

  watch(
    [() => currentRoute.value.path],
    async () => {
      const route = unref(currentRoute)

      if (!preventHandler(route))
        return

      const tTitle = route?.meta?.title as string
      pageTitle.value = tTitle ? ` ${tTitle} - ${title} ` : `${title}`
    },
    { immediate: true },
  )
}
