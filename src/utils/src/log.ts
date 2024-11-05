export function warn(message: string) {
  console.warn(`[admin warn]:${message}`)
}

export function error(message: string): never {
  throw new Error(`[admin error]:${message}`)
}
