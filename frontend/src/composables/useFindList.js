import { computed, shallowRef } from 'vue'
import { useApi } from './useApi'

export function useFindList(list, search) {
  const current = shallowRef(null)
  let lastQuery = null

  async function load(query = null) {
    lastQuery = query
    // Responses from older requests can only update their own state.
    const request = useApi(query === null ? list : search)
    current.value = request
    try {
      if (query === null) await request.execute()
      else await request.execute(query)
    } catch {
      // useApi exposes the request's error to the inline Retry control.
    }
  }

  return {
    rows: computed(() => current.value?.data.value ?? []),
    isLoading: computed(() => current.value?.loading.value ?? false),
    requestError: computed(() => current.value?.error.value ?? null),
    load,
    retry: () => load(lastQuery)
  }
}
