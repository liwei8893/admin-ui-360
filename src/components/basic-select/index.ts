import selectTable from '@cps/basic-select/src/SelectTable.vue'
import selectUsers from '@cps/basic-select/src/SelectUsers.vue'
import selectCourse from '@cps/basic-select/src/SelectCourse.vue'
import selectCourseOne from '@cps/basic-select/src/SelectCourseOne.vue'
import selectTag from '@cps/basic-select/src/SelectTag.vue'
import selectResource from '@cps/basic-select/src/SelectResource.vue'
import selectCourseQuestion from '@cps/basic-select/src/SelectCourseQuestion.vue'
import resource from './src/components/Resource.vue'
import { withInstall } from '@/utils'

export * from './src/typing'
export const SelectCourse = withInstall(selectCourse)
export const SelectCourseOne = withInstall(selectCourseOne)

export const SelectTable = withInstall(selectTable)

export const SelectUsers = withInstall(selectUsers)

export const SelectTag = withInstall(selectTag)

export const SelectResource = withInstall(selectResource)
export const Resource = withInstall(resource)

export const SelectCourseQuestion = withInstall(selectCourseQuestion)
