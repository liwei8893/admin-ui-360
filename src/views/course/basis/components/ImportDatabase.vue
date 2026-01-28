<script lang="tsx" setup>
import type { CompleteParams } from '@cps/qiniu-upload'
import { Message } from '@arco-design/web-vue'
import { useQiniuUpload } from '@cps/qiniu-upload'

// 文件信息接口
interface FileInfo {
  id: string
  file: File
  name: string
  size: number
  type: string
  status: 'pending' | 'uploading' | 'success' | 'error'
  progress: number
  url?: string
  error?: string
}

const emit = defineEmits(['success', 'register', 'import'])

const currentPeriodId = ref<number>()
const fileList = ref<FileInfo[]>([])
const dragActive = ref(false)
const uploadInput = ref<HTMLInputElement>()
// 上传加载状态
const loading = ref(false)

// 支持的文件类型（新增MP3格式）
const acceptTypes = '.xlsx,.xls,.csv,.txt,.doc,.docx,.pdf,.zip,.rar,.mp3'
const maxFileSize = 200 * 1024 * 1024 // 200MB
// const maxFiles = 20 // 移除上传数量限制

// 生成文件唯一ID（使用slice替代已弃用的substr）
function generateId(): string {
  // Date.now().toString(36) 生成时间戳的36进制表示
  // Math.random().toString(36) 生成随机字符串，slice(2)从第3个字符开始截取
  // 使用slice替代已弃用的substr方法
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`
}

// 格式化文件大小
function formatFileSize(bytes: number): string {
  if (bytes === 0)
    return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${Number.parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`
}

// 验证文件
function validateFile(file: File): string | null {
  if (file.size > maxFileSize) {
    return `文件 ${file.name} 大小超过限制 (${formatFileSize(maxFileSize)})`
  }

  const fileName = file.name.toLowerCase()
  const validTypes = acceptTypes.split(',')
  const isValidType = validTypes.some(type => fileName.endsWith(type.replace('.', '')))

  if (!isValidType) {
    return `文件 ${file.name} 格式不支持`
  }

  return null
}

// 添加文件到列表并按名称排序
function addFiles(files: FileList | File[]) {
  const fileArray = Array.from(files)

  // // 检查文件数量（移除数量限制）
  // if (fileList.value.length + fileArray.length > maxFiles) {
  //   Message.warning(`最多只能上传 ${maxFiles} 个文件`)
  //   return
  // }

  fileArray.forEach((file) => {
    const error = validateFile(file)
    if (error) {
      Message.warning(error)
      return
    }

    const fileInfo: FileInfo = {
      id: generateId(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'pending',
      progress: 0,
    }

    fileList.value.push(fileInfo)
  })

  // 按文件名排序
  fileList.value.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
}

// 处理文件选择
function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files) {
    addFiles(target.files)
    // 清空input值，允许选择相同文件
    target.value = ''
  }
}

// 移除文件
function removeFile(id: string) {
  const index = fileList.value.findIndex(item => item.id === id)
  if (index > -1) {
    fileList.value.splice(index, 1)
  }
}

// 清空所有文件
function clearAllFiles() {
  fileList.value = []
}

// 拖拽事件处理
function handleDragEnter(e: DragEvent) {
  e.preventDefault()
  dragActive.value = true
}

function handleDragLeave(e: DragEvent) {
  e.preventDefault()
  // 检查是否真的离开了拖拽区域
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const x = e.clientX
  const y = e.clientY

  if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
    dragActive.value = false
  }
}

function handleDragOver(e: DragEvent) {
  e.preventDefault()
}

function handleDrop(e: DragEvent) {
  e.preventDefault()
  dragActive.value = false

  if (e.dataTransfer?.files) {
    addFiles(e.dataTransfer.files)
  }
}

// 真实文件上传（使用useQiniuUpload）
async function uploadFile(fileInfo: FileInfo): Promise<CompleteParams> {
  return new Promise((resolve, reject) => {
    fileInfo.status = 'uploading'
    fileInfo.progress = 0

    // 使用useQiniuUpload进行实际上传
    const next = (progress: any) => {
      // 确保 progress.percent 存在且为有效数值
      // 直接使用 0-1 格式的进度值，不乘以100
      fileInfo.progress = progress?.percent || 0
    }

    const error = (err: any) => {
      fileInfo.status = 'error'
      fileInfo.error = err.message || '上传失败'
      fileInfo.progress = 0
      reject(new Error(err.message || 'Upload failed'))
    }

    const complete = (res: CompleteParams) => {
      fileInfo.status = 'success'
      fileInfo.progress = 1 // 完成时设置为1（100%）
      fileInfo.url = res.url
      resolve(res)
    }

    useQiniuUpload({
      file: fileInfo.file,
      next,
      error,
      complete,
    }).catch((err) => {
      fileInfo.status = 'error'
      fileInfo.error = err.message || '上传失败'
      fileInfo.progress = 0
      reject(err)
    })
  })
}

// 保存文件信息到数据库（使用CompleteParams数据）
async function saveFileToDatabase(fileInfo: FileInfo, uploadResult: CompleteParams): Promise<void> {
  try {
    await useApi.course.coursePeriodsFile.save({
      file_id: uploadResult.id,
      file_name: uploadResult.origin_name,
      periods_id: currentPeriodId.value,
      sort: 0,
    })
  }
  catch {
    throw new Error(`保存文件 ${fileInfo.name} 失败`)
  }
}

// 开始上传所有文件（优化为并发上传，保存数据库时按顺序）
async function startUpload() {
  if (fileList.value.length === 0) {
    Message.warning('请先选择文件')
    return
  }

  const pendingFiles = fileList.value.filter(item => item.status === 'pending')
  if (pendingFiles.length === 0) {
    Message.info('没有需要上传的文件')
    return
  }

  try {
    // 开始上传，设置加载状态为true
    loading.value = true
    const totalCount = pendingFiles.length

    // 1. 并发上传所有文件（不等待，异步执行）
    // 使用Promise.allSettled确保所有文件都尝试上传，即使部分失败也不影响其他文件
    const uploadPromises = pendingFiles.map(async (fileInfo, index) => {
      if (!fileInfo) {
        return { success: false, error: '文件不存在', index }
      }

      try {
        // 上传文件（并发执行）
        const uploadResult = await uploadFile(fileInfo)

        // 返回成功结果，包含上传结果和原始索引（用于按顺序保存）
        return {
          success: true,
          fileInfo,
          uploadResult,
          index,
        }
      }
      catch (error) {
        // 单个文件失败不影响其他文件继续处理
        fileInfo.status = 'error'
        fileInfo.error = (error as Error).message || '保存失败'
        Message.error(`文件 ${fileInfo.name} 上传失败: ${(error as Error).message || '未知错误'}`)

        return {
          success: false,
          fileInfo,
          error: (error as Error).message || '上传失败',
          index,
        }
      }
    })

    // 等待所有文件上传完成
    const uploadResults = await Promise.all(uploadPromises)

    // 2. 按原始文件顺序保存到数据库
    // 先按索引排序，确保按添加顺序保存
    const sortedResults = uploadResults
      .filter(result => result.success && result.uploadResult)
      .sort((a, b) => a.index - b.index)

    // 串行保存数据库（按顺序）
    for (let i = 0; i < sortedResults.length; i++) {
      const result = sortedResults[i]
      if (!result) {
        continue
      }
      if (result.success && result.fileInfo && result.uploadResult) {
        try {
          await saveFileToDatabase(result.fileInfo, result.uploadResult)

          // 显示进度信息
          Message.info(`已保存 ${i + 1}/${sortedResults.length} 个文件到数据库`)
        }
        catch (error) {
          // 数据库保存失败，但文件已上传成功
          result.fileInfo.status = 'error'
          result.fileInfo.error = (error as Error).message || '数据库保存失败'
          Message.error(`文件 ${result.fileInfo.name} 保存数据库失败: ${(error as Error).message || '未知错误'}`)
        }
      }
    }

    // 3. 根据结果显示最终状态
    // 计算实际成功的文件数（上传成功且数据库保存成功）
    const finalSuccessFiles = fileList.value.filter(item => item.status === 'success')
    const finalSuccessCount = finalSuccessFiles.length

    if (finalSuccessCount === totalCount) {
      Message.success(`所有文件处理成功 (${finalSuccessCount}/${totalCount})`)
      emit('success', fileList.value)
    }
    else if (finalSuccessCount > 0) {
      Message.warning(`部分文件处理成功，成功 ${finalSuccessCount}/${totalCount}`)
      emit('success', fileList.value.filter(item => item.status === 'success'))
    }
    else {
      Message.error('所有文件处理失败')
    }
  }
  catch {
    Message.error('文件上传过程中发生错误')
  }
  finally {
    // 上传结束，无论成功失败，都设置加载状态为false
    loading.value = false
  }
}

// 获取文件状态颜色
function getStatusColor(status: FileInfo['status']): string {
  switch (status) {
    case 'pending':
      return 'var(--color-neutral-6)'
    case 'uploading':
      return 'rgb(var(--primary-6))'
    case 'success':
      return 'rgb(var(--success-6))'
    case 'error':
      return 'rgb(var(--danger-6))'
    default:
      return 'var(--color-neutral-6)'
  }
}

// 获取文件状态文本
function getStatusText(status: FileInfo['status']): string {
  switch (status) {
    case 'pending':
      return '等待上传'
    case 'uploading':
      return '上传中'
    case 'success':
      return '上传成功'
    case 'error':
      return '上传失败'
    default:
      return '未知'
  }
}

// 模态框控制
const showModal = ref(false)

function handleOk(done: (closed: boolean) => void) {
  showModal.value = false
  done(true)
}

function openModal(periodId: number) {
  currentPeriodId.value = periodId
  showModal.value = true
  // 清空之前的数据
  clearAllFiles()
}

function handleClose() {
  clearAllFiles()
}

// 暴露给父组件的方法
defineExpose({
  open: openModal,
})
</script>

<template>
  <a-modal
    v-model:visible="showModal" title="导入数据库" :width="800" v-bind="$attrs" :on-before-ok="handleOk"
    :hide-cancel="true" :closable="false" ok-text="完成" :ok-loading="loading" :mask-closable="false" @close="handleClose"
  >
    <div class="import-database">
      <!-- 拖拽上传区域 -->
      <div
        class="upload-area" :class="{ 'drag-active': dragActive }" @dragenter="handleDragEnter"
        @dragover="handleDragOver" @dragleave="handleDragLeave" @drop="handleDrop" @click="uploadInput?.click()"
      >
        <div class="upload-content">
          <div class="upload-icon">
            📁
          </div>
          <div class="upload-text">
            <p class="mb-2 text-lg font-medium">
              拖拽文件到此处，或点击上传
            </p>
            <p class="text-sm text-gray-500">
              支持格式：{{ acceptTypes }} | 单个文件最大：{{ formatFileSize(maxFileSize) }}
            </p>
          </div>
        </div>

        <!-- 隐藏的文件输入 -->
        <input ref="uploadInput" type="file" multiple :accept="acceptTypes" class="hidden" @change="handleFileSelect">
      </div>

      <!-- 文件列表 -->
      <div v-if="fileList.length > 0" class="file-list">
        <div class="list-header">
          <h3 class="list-title">
            文件列表 ({{ fileList.length }})
          </h3>
          <a-button size="mini" type="text" :disabled="loading" @click="clearAllFiles">
            清空全部
          </a-button>
        </div>

        <div class="file-items">
          <div v-for="fileInfo in fileList" :key="fileInfo.id" class="file-item">
            <div class="file-info">
              <div class="file-icon">
                📄
              </div>
              <div class="file-details">
                <p class="file-name">
                  {{ fileInfo.name }}
                </p>
                <p class="file-size">
                  {{ formatFileSize(fileInfo.size) }}
                </p>
              </div>
            </div>

            <div class="file-status">
              <span class="status-text" :style="{ color: getStatusColor(fileInfo.status) }">
                {{ getStatusText(fileInfo.status) }}
              </span>

              <!-- 上传进度条 -->
              <a-progress
                v-if="fileInfo.status === 'uploading'"
                :percent="fileInfo.progress"
                size="small"
                :show-text="false"
                class="file-progress"
              />

              <!-- 错误信息 -->
              <p v-if="fileInfo.error" class="error-text">
                {{ fileInfo.error }}
              </p>
            </div>

            <div class="file-actions">
              <a-button v-if="fileInfo.status === 'pending'" size="mini" type="text" @click="removeFile(fileInfo.id)">
                🗑️
              </a-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div v-if="fileList.length > 0" class="action-buttons">
        <a-space>
          <a-button :disabled="loading" @click="clearAllFiles">
            清空
          </a-button>
          <a-button type="primary" :disabled="loading" @click="startUpload">
            开始上传
          </a-button>
        </a-space>
      </div>
    </div>
  </a-modal>
</template>

<style scoped>
@import '@/style/tailwind.css';

.import-database {
  @apply p-4;
}

.upload-area {
  @apply border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer transition-colors;

  &:hover {
    @apply border-primary-400 bg-primary-50;
  }

  &.drag-active {
    @apply border-primary-500 bg-primary-100;
  }
}

.upload-content {
  @apply flex flex-col items-center;
}

.upload-icon {
  @apply text-gray-400 mb-4 text-6xl;
}

.upload-text {
  @apply text-gray-600;
}

.hidden {
  @apply hidden;
}

.file-list {
  @apply mt-6;
}

.list-header {
  @apply flex justify-between items-center mb-4;
}

.list-title {
  @apply text-lg font-medium;
}

.file-items {
  @apply space-y-3 max-h-96 overflow-y-auto;
}

.file-item {
  @apply flex items-center justify-between p-3 border border-gray-200 rounded-lg;
}

.file-info {
  @apply flex items-center space-x-3 flex-1 min-w-0;
}

.file-icon {
  @apply text-gray-400 flex-shrink-0 text-2xl;
}

.file-details {
  @apply min-w-0;
}

.file-name {
  @apply font-medium text-gray-900 truncate;
}

.file-size {
  @apply text-sm text-gray-500;
}

.file-status {
  @apply flex flex-col items-end space-y-1 min-w-0 flex-1;
}

.status-text {
  @apply text-sm font-medium;
}

.file-progress {
  @apply w-32;
}

.error-text {
  @apply text-xs text-red-500;
}

.file-actions {
  @apply ml-3 flex-shrink-0;
}

.action-buttons {
  @apply mt-6 flex justify-center;
}

:deep(.arco-btn) {
  @apply min-w-20;
}
</style>
