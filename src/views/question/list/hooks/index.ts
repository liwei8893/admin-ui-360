export const useAToZ = (): string[] => {
  const tmp: string[] = []
  for (let i = 0; i < 26; i++)
    tmp.push(String.fromCharCode(65 + i))

  return tmp
}
