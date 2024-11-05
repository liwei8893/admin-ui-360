import type { RouteLocationNormalizedLoaded } from 'vue-router'

import { useTitle as _useTitle } from '@vueuse/core'
import { unref, watch } from 'vue'
import { useRouter } from 'vue-router'

/**
 * Listening to page changes and dynamically changing site titles
 */
export function useTitle(title: string, preventHandler: (
  route: RouteLocationNormalizedLoaded,
) => Promise<boolean> | boolean) {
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
