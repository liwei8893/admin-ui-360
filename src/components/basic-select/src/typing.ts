import type { BasicColumn } from '@cps/ma-crud/types'

export type BasicComponentType = Pick<BasicColumn, 'component'>
export type SelectPropsType = BasicComponentType & { modelValue?: any }
