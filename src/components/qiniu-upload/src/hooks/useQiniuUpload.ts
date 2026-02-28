import type { FileData, UploadConfig, UploadTask } from 'qiniu-js'
import { Message, Notification } from '@arco-design/web-vue'
import * as Etag from 'qetag-js'
import { createMultipartUploadV2Task } from 'qiniu-js'
import { useApi } from '@/api'
import tool from '@/utils/tool.ts'

// 拿到UploadTask.onProgress回调方法第一个参数的类型
export type ProgressCallbackType = Parameters<Parameters<UploadTask['onProgress']>[0]>[0]

// 拿到UploadTask.onError回调方法第一个参数的类型
export type ErrorCallbackType = NonNullable<Parameters<Parameters<UploadTask['onError']>[0]>[0]>

export interface UploadInfoResultModel {
  storage_mode: number
  origin_name: string
  object_name: string
  mime_type: string
  storage_path: string
  hash: string
  suffix: string
  size_byte: number
  size_info: string
  url: string
}
/**
 * 上传配置信息
 */
export interface QiniuUploadOptions {
  // 文件
  file: File
  // 进度回调
  next?: (progress: ProgressCallbackType) => void
  // 错误回调
  error: (err: ErrorCallbackType) => void
  // 成功回调
  complete: (res: CompleteParams) => void
  // 上传任务的配置信息
  config?: UploadConfig
  // 是否保存文件信息
  saveFileInfo?: (info: UploadInfoResultModel) => void
  // 文件已存在时是否显示通知（默认 true）
  showFileExistsNotification?: boolean
}

export interface CompleteData {
  hash: string
  key: string
  object_name: string
  storage_path: string
  suffix: string
  url: string
}

export interface CompleteParams extends CompleteData {
  fileSize: number
  fileType: string
  origin_name: string
  id: number
}

async function saveFileInfo(params: CompleteParams) {
  const { data } = await useApi.common.saveUploadInfo(params)
  return data
}
async function getUploadToken(fileExt: string) {
  const { data } = await useApi.common.getUploadToken({ fileExt })
  return data
}
export async function useQiniuUpload(options: QiniuUploadOptions) {
  if (!options.file)
    throw new Error('file is null')

  const fileExt = options.file?.name?.split('.')?.pop()?.toLowerCase()
  if (!fileExt) {
    Message.error('文件后缀获取失败,请检查文件类型是否正确!')
    throw new Error('文件后缀获取失败,请检查文件类型是否正确!')
  }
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
    if (options.showFileExistsNotification !== false) {
      Notification.info({ title: '文件已存在', content: `文件已存在,请勿重复上传! 请使用Hash搜索文件:\n${fileInfo.data.hash}`, duration: 0, closable: true })
    }
    fileInfo.data.url = tool.attachUrl(fileInfo.data.url)
    options?.complete(fileInfo.data)
    return null
  }

  const { token, key } = await getUploadToken(fileExt)

  const fileData: FileData = { type: 'file', data: options.file, key }

  const config: UploadConfig = {
    tokenProvider: (): Promise<string> => {
      return Promise.resolve(token)
    },
    ...options.config,
  }
  const uploadTask = createMultipartUploadV2Task(fileData, config)
  uploadTask.onProgress((progress) => {
    if (options.next)
      options.next(progress)
  })
  uploadTask.onError((error) => {
    if (error)
      options?.error(error)
  })
  uploadTask.onComplete(async (result) => {
    const res = result ? JSON.parse(result) : {}
    // 上报完成信息
    const params: CompleteParams = {
      fileSize,
      fileType,
      origin_name: fileName,
      ...res,
    }
    const fileInfo = await saveFileInfo(params)
    if (fileInfo) {
      params.id = fileInfo.id
    }
    options?.complete(params)
  })

  await uploadTask.start()

  return uploadTask
}
