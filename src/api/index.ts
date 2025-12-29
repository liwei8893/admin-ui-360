/**
 * API 统一导出入口
 * 聚合所有模块的 API 导出，便于统一管理和使用
 */

import { operation } from '@/api/operation'
import { pay } from '@/api/pay'
import { play } from '@/api/play'
import { system } from '@/api/system'
import { ai } from './ai'
import { commerce } from './commerce'
import common from './common'
import { course } from './course'
import { crm } from './crm'
import { orders } from './order'
import { question } from './question'
import { score } from './score'
import * as sta from './sta'
import { users } from './users'

export const useApi = {
  users,
  orders,
  course,
  question,
  common,
  score,
  system,
  operation,
  sta,
  pay,
  commerce,
  play,
  ai,
  crm,
}
