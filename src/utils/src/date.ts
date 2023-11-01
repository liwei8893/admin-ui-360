/**
 * Independent time operation tool to facilitate subsequent switch to dayjs
 */
import type { ConfigType } from 'dayjs'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import isBetween from 'dayjs/plugin/isBetween'

dayjs.extend(isBetween)
dayjs.locale('zh-cn')
const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss'
const DATE_FORMAT = 'YYYY-MM-DD'

export const dateUtil = dayjs

export function formatToDateTime(date: ConfigType,
  format = DATE_TIME_FORMAT): string {
  if (typeof date === 'number' || (typeof date === 'string' && date.length === 10))
    date = +date * 1000

  return dateUtil(date).format(format)
}

export function formatToDate(date: ConfigType,
  format = DATE_FORMAT): string {
  if (typeof date === 'number' || (typeof date === 'string' && date.length === 10))
    date = +date * 1000

  return dateUtil(date).format(format)
}

export function formatToMinuteSecond(second: string | number) {
  const date = dateUtil(0).second(Number.parseInt(typeof second === 'string' ? second : String(second)))

  let str = ''
  if (date.minute() >= 0)
    str += `${date.minute()}′`

  if (date.second() >= 0)
    str += `${date.second()}″`

  return str
}
