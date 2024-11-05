import { withInstall } from '@/utils'
import impExcel from './src/ImportExcel.vue'

export const ImpExcel = withInstall(impExcel)
export { aoaToSheetXlsx, jsonToSheetXlsx } from './src/Export2Excel'
export * from './src/typing'
