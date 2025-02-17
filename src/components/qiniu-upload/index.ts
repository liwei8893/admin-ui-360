import { withInstall } from '@/utils'
import qiniuUpload from '@cps/qiniu-upload/src/index.vue'

export { useQiniuUpload } from '@cps/qiniu-upload/src/hooks/useQiniuUpload'
export type { CompleteData, CompleteParams, ErrorCallbackType, ProgressCallbackType, QiniuUploadOptions, UploadInfoResultModel } from '@cps/qiniu-upload/src/hooks/useQiniuUpload'
export const QiniuUpload = withInstall(qiniuUpload)
