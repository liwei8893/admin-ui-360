import CryptoJS from 'crypto-js'
import uploadConfig from '@/config/upload'
import CityLinkageJson from '@/components/ma-cityLinkage/lib/city.json'

const typeColor = (type = 'default') => {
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
    catch (err) {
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
    catch (err) {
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
      exp.setTime(exp.getTime() + parseInt(cfg.expires) * 1000)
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
const screen = (element) => {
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
const cityToCode = (province, city = undefined, area = undefined, split = ' / ') => {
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
  catch (e) {
    return ''
  }
}

/* 复制对象 */
const objCopy = (obj) => {
  return JSON.parse(JSON.stringify(obj))
}

/* 日期格式化 */
const dateFormat = (date, fmt = 'yyyy-MM-dd hh:mm:ss', isDefault = '-') => {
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
  if (/(y+)/.test(fmt))
    fmt = fmt.replace(RegExp.$1, (`${date.getFullYear()}`).substr(4 - RegExp.$1.length))

  for (const k in o) {
    if (new RegExp(`(${k})`).test(fmt))
      fmt = fmt.replace(RegExp.$1, RegExp.$1.length === 1 ? o[k] : (`00${o[k]}`).substr((`${o[k]}`).length))
  }
  return fmt
}

/* 千分符 */
const groupSeparator = (num) => {
  num = `${num}`
  if (!num.includes('.'))
    num += '.'

  return num
    .replace(/(\d)(?=(\d{3})+\.)/g, ($0, $1) => {
      return `${$1},`
    })
    .replace(/\.$/, '')
}

const md5 = (str) => {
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

const capsule = (title, info, type = 'primary') => {
  // eslint-disable-next-line no-console
  console.log(
    `%c ${title} %c ${info} %c`,
    'background:#35495E; padding: 1px; border-radius: 3px 0 0 3px; color: #fff;',
    `background:${typeColor(type)}; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff;`,
    'background:transparent',
  )
}

const formatSize = (size) => {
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

const download = (res, downName = '') => {
  const aLink = document.createElement('a')
  const blob = new Blob([res.data], { type: res.headers['content-type'].replace(';charset=utf8', '') })

  let fileName
  if (!downName) {
    const contentDisposition = decodeURI(res.headers['content-disposition'])
    const result = contentDisposition.match(/filename\*=utf-8\'\'(.+)/gi)
    fileName = result?.[0].replace(/filename\*=utf-8\'\'/gi, '')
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
 * 对象转url参数
 * @param {*} data
 * @param {*} isPrefix
 */
const httpBuild = (data, isPrefix = false) => {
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

const getRequestParams = (url) => {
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

const attachUrl = (path, defaultStorage = 'QINIU') => {
  if (/http/g.test(path))
    return path

  return uploadConfig.storage[defaultStorage] + path
}

/**
 * 获取token
 */
const getToken = () => {
  return local.get('token')
}
/**
 * 转Unix时间戳
 */

const toUnixTime = (date) => {
  return Math.floor(new Date(date).getTime() / 1000)
}

const arrSum = (arr) => {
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
}
