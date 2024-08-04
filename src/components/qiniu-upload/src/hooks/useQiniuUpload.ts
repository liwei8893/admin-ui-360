import { upload } from 'qiniu-js'
import type { Config, Extra } from 'qiniu-js/src/upload/base'
import type { UploadProgress } from 'qiniu-js/esm/upload/base'
import type { QiniuError, QiniuNetworkError, QiniuRequestError } from 'qiniu-js/esm/errors'
import type { UploadCompleteData } from 'qiniu-js/esm/api'
import * as Etag from 'qetag-js'
import { useApi } from '@/api'

/**
 * 上传配置信息
 */
export interface QiniuUploadOptions {
  // 文件
  file: File
  // 进度回调
  next: (response: UploadProgress) => void
  // 错误回调
  error: (err: QiniuError | QiniuRequestError | QiniuNetworkError) => void
  // 成功回调
  complete: (res: UploadCompleteData) => void
  // 上传文件的资源信息配置
  putExtra?: Partial<Extra>
  // 上传任务的配置信息
  config?: Config
}

export interface QiniuUploadReturnMethods {
  subscription: any
}

export async function useQiniuUpload(options: QiniuUploadOptions): Promise<QiniuUploadReturnMethods | null> {
  if (!options.file)
    throw new Error('file is null')

  const fileExt = options.file?.name?.split('.')?.pop()?.toLowerCase()
  const fileSize = options.file?.size
  const fileType = options.file?.type
  const fileName = options.file?.name

  const file = new Etag.File({
    file: options.file,
  })
  const etag = new Etag.Normal(file)
  const hash = await etag.get()
  const fileInfo = await useApi.common.getFileInfoByHash(hash)
  if (fileInfo.data?.id) {
    options?.complete(fileInfo.data)
    return null
  }

  const getUploadToken = async () => {
    const { data } = await useApi.common.getUploadToken({ fileExt })
    return data
  }
  const { token, key } = await getUploadToken()

  const observable = upload(options.file, key, token, options.putExtra, options.config)

  const next = (response: UploadProgress) => {
    options.next && options.next(response)
  }
  const error = (err: QiniuError | QiniuRequestError | QiniuNetworkError) => {
    options.error && options.error(err)
  }
  const complete = async (res: UploadCompleteData) => {
    // 上报完成信息
    const params = {
      fileSize,
      fileType,
      origin_name: fileName,
      ...res,
    }
    await useApi.common.saveUploadInfo(params)
    options.complete && options.complete(params)
  }
  const subscription = observable.subscribe({ next, error, complete })

  return {
    subscription,
  }
}
