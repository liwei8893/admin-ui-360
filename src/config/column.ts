import type { BasicColumn } from '@cps/ma-crud/types'

const defaultColumn: { [key: string]: BasicColumn } = {
  id: {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    search: false,
    width: 100,
  },
}

export default defaultColumn
