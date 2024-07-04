import process from 'node:process'
// 读取所有环境变量配置文件以处理.env
export function wrapperEnv(envConf: Recordable): ViteEnv {
  const ret: any = {}

  for (const envName of Object.keys(envConf)) {
    let realName = envConf[envName].replace(/\\n/g, '\n')
    realName = realName === 'true' ? true : realName === 'false' ? false : realName

    if (envName === 'VITE_APP_PORT')
      realName = Number(realName)

    if (envName === 'VITE_APP_PROXY' && realName) {
      try {
        realName = JSON.parse(realName.replace(/'/g, '"'))
      }
      catch (error) {
        realName = ''
      }
    }
    ret[envName] = realName
    if (typeof realName === 'string')
      process.env[envName] = realName
    else if (typeof realName === 'object')
      process.env[envName] = JSON.stringify(realName)
  }
  return ret
}
