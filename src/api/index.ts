import { users } from './users'
import { orders } from './order'
import { course } from './course'
import { question } from './question'
import { score } from './score'
import common from './common'
import * as sta from './sta'
import { commerce } from './commerce'
import { system } from '@/api/system'
import { operation } from '@/api/operation'
import { pay } from '@/api/pay'
import { play } from '@/api/play'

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
}
