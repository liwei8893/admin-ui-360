import impExcel from './src/ImportExcel.vue'
import { withInstall } from '@/utils'

export const ImpExcel = withInstall(impExcel)
export * from './src/typing'
export { jsonToSheetXlsx, aoaToSheetXlsx } from './src/Export2Excel'
