export const adminSave = data => useHttp.Post<ResOptions>('order/signup/adminSave', data)

export const batchAdminSave = data => useHttp.Post<ResOptions>('order/signup/batchAdminSave', data)
