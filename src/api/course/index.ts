/**
 * 课程模块 API 导出
 * 聚合课程相关子模块的导出
 */

import * as chapter from '@/api/course/chapter'
import courseIndex from '@/api/course/courseIndex'
import * as courseShop from '@/api/course/courseShop'
import * as history from '@/api/course/history'
import * as sun from '@/api/course/sun'
import * as talk from '@/api/course/talk'
import basis from './basis'
import basisType from './basisType'
import * as coursePeriodsFile from './coursePeriodsFile'
import signupConfig from './signupConfig'

export const course = {
  basis,
  signupConfig,
  basisType,
  courseIndex,
  history,
  chapter,
  sun,
  talk,
  courseShop,
  coursePeriodsFile,
}
