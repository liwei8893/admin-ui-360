import { isNull, isUndefined } from 'lodash-es'

export { isClient } from '@vueuse/core'

export { isArray, isFunction, isMap, isString, noop } from 'lodash-es'

export { isBoolean, isEmpty, isEqual, isNull, isNumber, isUndefined, upperFirst } from 'lodash-es'

export function is(val: unknown, type: string) {
  return toString.call(val) === `[object ${type}]`
}

export function isUrl(path: string): boolean {
  const reg
    = /(((^https?:(?:\/\/)?)(?:[-;:&=+$,\w]+@)?[A-Za-z0-9.-]+(?::\d+)?|(?:www.|[-;:&=+$,\w]+@)[A-Za-z0-9.-]+)((?:\/[+~%/.\w-]*)?\??[-+=&;%@.\w]*(?:#\w*)?)?)$/
  return reg.test(path)
}

export const isDefined = <T = unknown>(val?: T): val is T => !isUndefined(val)

export const isNullOrUndefined = <T = unknown>(val?: T): val is T => isUndefined(val) || isNull(val)

export const isObject = (val: any): val is Record<any, any> => val !== null && is(val, 'Object')

export const isMobile = !!navigator.userAgent.match(
  /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i,
)
