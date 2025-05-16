import CityLinkageJson from '@/components/ma-cityLinkage/lib/city.json'
import uploadConfig from '@/config/upload'
import CryptoJS from 'crypto-js'

function typeColor(type = 'default') {
  let color = ''
  switch (type) {
    case 'default':
      color = '#35495E'
      break
    case 'primary':
      color = '#3488ff'
      break
    case 'success':
      color = '#43B883'
      break
    case 'warning':
      color = '#e6a23c'
      break
    case 'danger':
      color = '#f56c6c'
      break
    default:
      break
  }
  return color
}

/**
 * LocalStorage
 */
const local = {
  set(table, settings) {
    const _set = JSON.stringify(settings)
    return localStorage.setItem(table, _set)
  },
  get(table) {
    try {
      const data = localStorage.getItem(table)
      if (!data)
        return undefined

      return JSON.parse(data)
    }
    catch {
      return undefined
    }
  },
  remove(table) {
    return localStorage.removeItem(table)
  },
  clear() {
    return localStorage.clear()
  },
}

/**
 * SessionStorage
 */
const session = {
  set(table, settings) {
    const _set = JSON.stringify(settings)
    return sessionStorage.setItem(table, _set)
  },
  get(table) {
    try {
      const data = sessionStorage.getItem(table)
      if (!data)
        return undefined

      return JSON.parse(data)
    }
    catch {
      return undefined
    }
  },
  remove(table) {
    return sessionStorage.removeItem(table)
  },
  clear() {
    return sessionStorage.clear()
  },
}

/**
 * CookieStorage
 */
const cookie = {
  set(name, value, config = {}) {
    const cfg = {
      expires: null,
      path: null,
      domain: null,
      secure: false,
      httpOnly: false,
      ...config,
    }
    let cookieStr = `${name}=${encodeURIComponent(value)}`
    if (cfg.expires) {
      const exp = new Date()
      exp.setTime(exp.getTime() + Number.parseInt(cfg.expires) * 1000)
      cookieStr += `;expires=${exp.toUTCString()}`
    }
    if (cfg.path)
      cookieStr += `;path=${cfg.path}`

    if (cfg.domain)
      cookieStr += `;domain=${cfg.domain}`

    document.cookie = cookieStr
  },
  get(name) {
    const arr = document.cookie.match(new RegExp(`(^| )${name}=([^;]*)(;|$)`))
    if (arr != null)
      return decodeURIComponent(arr[2])
    else
      return null
  },
  remove(name) {
    const exp = new Date()
    exp.setTime(exp.getTime() - 1)
    document.cookie = `${name}=;expires=${exp.toUTCString()}`
  },
}

/* Fullscreen */
function screen(element) {
  const el = document as any
  const isFull = !!(
    el.webkitIsFullScreen
    || el.mozFullScreen
    || el.msFullscreenElement
    || el.fullscreenElement
  )
  if (isFull) {
    if (el.exitFullscreen)
      el.exitFullscreen()
    else if (el.msExitFullscreen)
      el.msExitFullscreen()
    else if (el.mozCancelFullScreen)
      el.mozCancelFullScreen()
    else if (el.webkitExitFullscreen)
      el.webkitExitFullscreen()
  }
  else {
    if (element.requestFullscreen)
      element.requestFullscreen()
    else if (element.msRequestFullscreen)
      element.msRequestFullscreen()
    else if (element.mozRequestFullScreen)
      element.mozRequestFullScreen()
    else if (element.webkitRequestFullscreen)
      element.webkitRequestFullscreen()
  }
}

// 城市代码翻译成名称
function cityToCode(province, city = undefined, area = undefined, split = ' / ') {
  try {
    const provinceData = CityLinkageJson.filter(item => province === item.code)[0]
    if (!city)
      return provinceData.name

    const cityData = provinceData.children.filter(item => city === item.code)[0]

    if (!area)
      return [provinceData.name, cityData.name].join(split)

    const areaData = cityData.children.filter(item => area === item.code)[0]

    return [provinceData.name, cityData.name, areaData.name].join(split)
  }
  catch {
    return ''
  }
}

/* 复制对象 */
function objCopy(obj) {
  return JSON.parse(JSON.stringify(obj))
}

/* 日期格式化 */
function dateFormat(date, fmt = 'yyyy-MM-dd hh:mm:ss', isDefault = '-') {
  if (date.toString().length === 10)
    date = date * 1000

  date = new Date(date)

  if (date.valueOf() < 1)
    return isDefault

  const o = {
    'M+': date.getMonth() + 1, // 月份
    'd+': date.getDate(), // 日
    'h+': date.getHours(), // 小时
    'm+': date.getMinutes(), // 分
    's+': date.getSeconds(), // 秒
    'q+': Math.floor((date.getMonth() + 3) / 3), // 季度
    'S': date.getMilliseconds(), // 毫秒
  }
  // 定义一个正则表达式对象，用于匹配年份格式
  // 移除不必要的捕获组，因为原代码仅需匹配，无需捕获
  const yearRegex = /y+/
  if (yearRegex.test(fmt))
  // 使用 replace 方法的回调函数来避免使用 RegExp.$1 静态属性
    fmt = fmt.replace(yearRegex, match => (`${date.getFullYear()}`).slice(4 - match.length))

  for (const k in o) {
    if (new RegExp(`(${k})`).test(fmt))
      fmt = fmt.replace(new RegExp(`(${k})`), match => match.length === 1 ? o[k] : (`00${o[k]}`).slice((`${o[k]}`).length))
  }
  return fmt
}

/* 千分符 */
function groupSeparator(num) {
  num = `${num}`
  if (!num.includes('.'))
    num += '.'

  return num
    .replace(/(\d)(?=(\d{3})+\.)/g, ($0, $1) => {
      return `${$1},`
    })
    .replace(/\.$/, '')
}

function md5(str) {
  return CryptoJS.MD5(str).toString()
}

const base64 = {
  encode(data) {
    return CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(data))
  },
  decode(cipher) {
    return CryptoJS.enc.Base64.parse(cipher).toString(CryptoJS.enc.Utf8)
  },
}

const aes = {
  encode(data, secretKey) {
    const result = CryptoJS.AES.encrypt(data, CryptoJS.enc.Utf8.parse(secretKey), {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    })
    return result.toString()
  },
  decode(cipher, secretKey) {
    const result = CryptoJS.AES.decrypt(cipher, CryptoJS.enc.Utf8.parse(secretKey), {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    })
    return CryptoJS.enc.Utf8.stringify(result)
  },
}

function capsule(title, info, type = 'primary') {
  // eslint-disable-next-line no-console
  console.log(
    `%c ${title} %c ${info} %c`,
    'background:#35495E; padding: 1px; border-radius: 3px 0 0 3px; color: #fff;',
    `background:${typeColor(type)}; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff;`,
    'background:transparent',
  )
}

function formatSize(size) {
  if (typeof size == 'undefined')
    return '0'

  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
  let index = 0
  for (let i = 0; size >= 1024 && i < 5; i++) {
    size /= 1024
    index = i
  }
  return Math.round(size) + units[index]
}

function download(res, downName = '') {
  const aLink = document.createElement('a')
  const blob = new Blob([res.data], { type: res.headers['content-type'].replace(';charset=utf8', '') })

  let fileName
  if (!downName) {
    const contentDisposition = decodeURI(res.headers['content-disposition'])
    const result = contentDisposition.match(/filename\*=utf-8''(.+)/gi)
    fileName = result?.[0].replace(/filename\*=utf-8''/gi, '')
  }
  else {
    fileName = downName
  }
  aLink.href = URL.createObjectURL(blob)
  // 设置下载文件名称
  aLink.setAttribute('download', fileName)
  document.body.appendChild(aLink)
  aLink.click()
  document.body.removeChild(aLink)
  URL.revokeObjectURL(aLink.href)
}

/**
 * 下载fetch响应的文件（直接接收response对象）
 * @param response fetch返回的response对象
 * @param defaultName 备用文件名（当content-disposition未提供时使用）
 */
async function downloadByResponse(response: Response, defaultName = '下载文件') {
  // 创建a标签用于触发下载
  const aLink = document.createElement('a')

  // 从response中提取Blob数据
  const blob = await response.blob()

  // 创建对象URL
  const objectUrl = URL.createObjectURL(blob)
  aLink.href = objectUrl

  // 解析content-disposition头获取文件名（处理UTF-8编码）
  const contentDisposition = response.headers.get('content-disposition')
  let fileName = defaultName
  if (contentDisposition) {
    // 匹配UTF-8编码的文件名（格式：filename*=UTF-8''文件名）
    const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i)
    if (utf8Match) {
      fileName = decodeURIComponent(utf8Match[1])
    }
    else {
      // 兼容普通格式（filename=文件名）
      const normalMatch = contentDisposition.match(/filename=([^;]+)/i)
      if (normalMatch) {
        fileName = normalMatch[1].replace(/^"|"$/g, '') // 去除可能的引号
      }
    }
  }

  // 设置下载属性并触发点击
  aLink.setAttribute('download', fileName)
  document.body.appendChild(aLink)
  aLink.click()

  // 清理资源
  document.body.removeChild(aLink)
  URL.revokeObjectURL(objectUrl)
}

/**
 * 对象转url参数
 * @param {*} data
 * @param {*} isPrefix
 */
function httpBuild(data, isPrefix = false) {
  const prefix = isPrefix ? '?' : ''
  const _result: string[] = []
  for (const key in data) {
    const value = data[key]
    // 去掉为空的参数
    if (['', undefined, null].includes(value))
      continue

    if (value.constructor === Array) {
      value.forEach((_value) => {
        _result.push(`${encodeURIComponent(key)}[]=${encodeURIComponent(_value)}`)
      })
    }
    else {
      _result.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    }
  }

  return _result.length ? prefix + _result.join('&') : ''
}

function getRequestParams(url) {
  const theRequest = {}
  if (url.includes('?')) {
    const params = url.split('?')[1].split('&')
    for (let i = 0; i < params.length; i++) {
      const param = params[i].split('=')
      theRequest[param[0]] = decodeURIComponent(param[1])
    }
  }
  return theRequest
}

function attachUrl(path, defaultStorage = 'QINIU') {
  if (/http/.test(path))
    return path

  return uploadConfig.storage[defaultStorage] + path
}

/**
 * 获取token
 */
function getToken() {
  return local.get('token')
}
/**
 * 转Unix时间戳
 */

function toUnixTime(date) {
  return Math.floor(new Date(date).getTime() / 1000)
}

function arrSum(arr) {
  let sum = 0
  arr.map(item => (sum += item))
  return sum
}

export default {
  local,
  session,
  cookie,
  screen,
  objCopy,
  dateFormat,
  groupSeparator,
  md5,
  base64,
  aes,
  capsule,
  formatSize,
  download,
  httpBuild,
  attachUrl,
  getToken,
  toUnixTime,
  arrSum,
  getRequestParams,
  cityToCode,
  downloadByResponse,
}
