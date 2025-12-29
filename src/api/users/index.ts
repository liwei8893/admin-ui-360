/**
 * 用户模块 API 导出
 * 聚合用户相关子模块的导出
 */

import courseRecord from './courseRecord'
import * as remark from './remark'
import * as score from './score'
import * as sta from './sta'
import * as userDownloadFileLog from './userDownloadFileLog.ts'
import * as user from './users'

export const users = {
  user,
  courseRecord,
  score,
  sta,
  remark,
  userDownloadFileLog,
}
