import { compression } from 'vite-plugin-compression2'

export function createCompression() {
  return compression({
    algorithms: ['gz', 'br'],
  })
}
