import { useUserStore } from '@/store'

const auth = (name): boolean => {
  const userStore = useUserStore()
  return !!(userStore.codes && userStore.codes.includes(name)) || !!(userStore.codes && userStore.codes.includes('*'))
}

export default auth
