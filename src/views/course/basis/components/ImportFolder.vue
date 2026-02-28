<script lang="tsx" setup>
import type { CompleteParams } from '@cps/qiniu-upload'
import { Message } from '@arco-design/web-vue'
import { useQiniuUpload } from '@cps/qiniu-upload'
import { useDictStore } from '@/store'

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

// 文件夹信息接口
interface FolderInfo {
  id: string
  name: string
  files: FileInfo[]
  status: 'pending' | 'processing' | 'success' | 'error'
  progress: number
  error?: string
}

type FileWithPath = File & { webkitRelativePath?: string }

const emit = defineEmits(['success'])

const dictStore = useDictStore()
const currentCourseBasisId = ref<number>()
const currentParentId = ref<number>(0)
const folderList = ref<FolderInfo[]>([])
const dragActive = ref(false)
const uploadInput = ref<HTMLInputElement>()
const loading = ref(false)
const totalFileCount = computed(() => folderList.value.reduce((sum, folder) => sum + folder.files.length, 0))

// 生成文件或文件夹唯一ID
function generateId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`
}

function extractFoldersFromFiles<T>(
  files: ArrayLike<FileWithPath>,
  buildFileInfo: (file: File) => T | null,
): Map<string, T[]> {
  const folderMap = new Map<string, T[]>()
  const fileArray = Array.from(files ?? [])
  const hasAnyRelativePath = fileArray.some(file => (file.webkitRelativePath || '').trim())

  if (!hasAnyRelativePath)
    return folderMap

  for (const file of fileArray) {
    const relativePath = file.webkitRelativePath || ''
    const folderName = relativePath.split('/')[0]?.trim()
    if (!folderName)
      continue

    const fileInfo = buildFileInfo(file)
    if (!fileInfo)
      continue

    if (!folderMap.has(folderName)) {
      folderMap.set(folderName, [])
    }

    folderMap.get(folderName)?.push(fileInfo)
  }

  return folderMap
}

// 处理文件选择
function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files) {
    // 使用FileList处理函数
    const folderMap = extractFoldersFromFiles<FileInfo>(target.files, (file): FileInfo | null => {
      return {
        id: generateId(),
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'pending',
        progress: 0,
      }
    })

    if (folderMap.size === 0) {
      Message.warning('请选择文件夹，不要直接选择文件')
      target.value = ''
      return
    }

    // 为每个文件夹创建条目
    for (const [folderName, files] of folderMap) {
      if (files.length > 0) {
        const folderInfo: FolderInfo = {
          id: generateId(),
          name: folderName,
          files,
          status: 'pending',
          progress: 0,
        }
        folderList.value.push(folderInfo)
      }
    }

    // 按文件夹名称排序
    folderList.value.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))

    // 清空input值，允许选择相同文件
    target.value = ''
  }
}

// 移除文件夹
function removeFolder(id: string) {
  const index = folderList.value.findIndex(item => item.id === id)
  if (index > -1) {
    folderList.value.splice(index, 1)
  }
}

// 清空所有文件夹
function clearAllFolders() {
  folderList.value = []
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

// 递归处理文件夹中的文件
async function readDirectoryContents(dirEntry: FileSystemDirectoryEntry): Promise<File[]> {
  const files: File[] = []
  const reader = dirEntry.createReader()

  // 循环读取所有entries（某些文件系统限制每次最多返回100个条目）
  let entries: FileSystemEntry[] = []
  do {
    entries = await new Promise<FileSystemEntry[]>((resolve) => {
      reader.readEntries((subEntries) => {
        resolve(subEntries)
      })
    })

    for (const entry of entries) {
      if (entry.isFile) {
        const file = await new Promise<File>((resolve) => {
          (entry as FileSystemFileEntry).file((file) => {
            resolve(file)
          })
        })
        files.push(file)
      }
      else if (entry.isDirectory) {
        const subFiles = await readDirectoryContents(entry as FileSystemDirectoryEntry)
        files.push(...subFiles)
      }
    }
  } while (entries.length > 0)

  return files
}

// 处理文件夹拖拽

async function handleFolderDrop(items: DataTransferItemList) {
  const folderMap = new Map<string, FileInfo[]>()
  const processedFolders = new Set<string>()
  // 将DataTransferItemList转换为数组，避免遍历时的问题
  const itemArray = Array.from(items)
  // 收集所有文件夹条目
  const directoryEntries: FileSystemDirectoryEntry[] = []
  for (const item of itemArray) {
    if (item.kind === 'file') {
      const entry = item.webkitGetAsEntry ? item.webkitGetAsEntry() : null
      if (entry && entry.isDirectory) {
        directoryEntries.push(entry as FileSystemDirectoryEntry)
      }
    }
  }

  // 处理每个文件夹
  for (const dirEntry of directoryEntries) {
    const folderName = dirEntry.name
    // 跳过已处理的文件夹
    if (processedFolders.has(folderName)) {
      continue
    }

    processedFolders.add(folderName)
    // 读取文件夹内的所有文件
    const files = await readDirectoryContents(dirEntry)

    if (!folderMap.has(folderName)) {
      folderMap.set(folderName, [])
    }
    for (const file of files) {
      const fileInfo: FileInfo = {
        id: generateId(),
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'pending',
        progress: 0,
      }
      folderMap.get(folderName)?.push(fileInfo)
    }
  }

  return folderMap
}

function handleDrop(e: DragEvent) {
  e.preventDefault()
  dragActive.value = false
  if (e.dataTransfer?.items) {
    // 检查是否包含文件（而不是文件夹）
    const items = Array.from(e.dataTransfer.items)
    const hasFile = items.some(item => item.kind === 'file' && item.webkitGetAsEntry()?.isFile)
    const hasDirectory = items.some(item => item.kind === 'file' && item.webkitGetAsEntry()?.isDirectory)
    // 如果包含文件但没有文件夹，拒绝处理
    if (hasFile && !hasDirectory) {
      Message.warning('请拖拽文件夹，不要直接拖拽文件')
      return
    }

    if (hasDirectory) {
      // 处理文件夹拖拽
      handleFolderDrop(e.dataTransfer.items).then((folderMap) => {
        for (const [folderName, files] of folderMap) {
          if (files.length > 0) {
            const folderInfo: FolderInfo = {
              id: generateId(),
              name: folderName,
              files,
              status: 'pending',
              progress: 0,
            }
            folderList.value.push(folderInfo)
          }
        }

        // 按文件夹名称排序
        folderList.value.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
      })
    }
  }
}
// 真实文件上传（使用useQiniuUpload）
async function uploadFile(fileInfo: FileInfo): Promise<CompleteParams> {
  return new Promise((resolve, reject) => {
    fileInfo.status = 'uploading'
    fileInfo.progress = 0

    // 使用useQiniuUpload进行实际上传
    const next = (progress: any) => {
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
      fileInfo.progress = 1
      fileInfo.url = res.url
      resolve(res)
    }

    useQiniuUpload({
      showFileExistsNotification: false,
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

// 上传文件夹中的所有文件
async function uploadFolderFiles(folderInfo: FolderInfo, chapterId: number): Promise<void> {
  folderInfo.status = 'processing'
  const totalFiles = folderInfo.files.length
  let successCount = 0

  // 并发上传文件夹中的所有文件
  const uploadPromises = folderInfo.files.map(async (fileInfo) => {
    if (!fileInfo || fileInfo.status !== 'pending') {
      return { success: false, error: '文件不存在或状态不正确', fileInfo }
    }

    try {
      // 上传文件
      const uploadResult = await uploadFile(fileInfo)

      // 保存到数据库
      await useApi.course.coursePeriodsFile.save({
        file_id: uploadResult.id,
        file_name: uploadResult.origin_name,
        periods_id: chapterId,
        course_basis_id: currentCourseBasisId.value,
        sort: 0,
      })

      successCount++
      return { success: true, fileInfo }
    }
    catch (error) {
      // 单个文件失败不影响其他文件
      fileInfo.status = 'error'
      fileInfo.error = (error as Error).message || '保存失败'
      Message.error(`文件 ${fileInfo.name} 上传失败: ${(error as Error).message || '未知错误'}`)
      return { success: false, fileInfo, error: (error as Error).message || '上传失败' }
    }
  })

  // 等待所有文件处理完成
  await Promise.all(uploadPromises)

  if (successCount === totalFiles) {
    folderInfo.status = 'success'
  }
  else {
    folderInfo.status = 'error'
    folderInfo.error = `部分文件上传失败 (${totalFiles - successCount}/${totalFiles})`
  }
}

// 开始导入所有文件夹
async function startImport() {
  if (folderList.value.length === 0) {
    Message.warning('请先选择文件夹')
    return
  }

  const pendingFolders = folderList.value.filter(item => item.status === 'pending')
  if (pendingFolders.length === 0) {
    Message.info('没有需要导入的文件夹')
    return
  }

  try {
    loading.value = true
    const totalCount = pendingFolders.length

    // 首先获取已有章节列表
    let existingChapters: any[] = []
    try {
      const chapterListRes = await useApi.course.chapter.getList({
        course_basis_id: currentCourseBasisId.value,
        withCoursePeriod: true,
        page: 1,
        pageSize: 1000,
        orderBy: ['serial_num', 'id'],
        orderType: ['asc', 'asc'],
      })

      // 递归展平章节树，获取所有章节
      const flattenChapters = (chapters: any[]): any[] => {
        const result: any[] = []
        for (const chapter of chapters) {
          result.push(chapter)
          if (chapter.children && chapter.children.length > 0) {
            result.push(...flattenChapters(chapter.children))
          }
        }
        return result
      }

      const allChapters = flattenChapters(chapterListRes.data || [])

      // 根据parent_id过滤出当前父节点下的直接子章节
      existingChapters = allChapters.filter(
        (chapter: any) => chapter.parent_id === currentParentId.value,
      )
    }
    catch (error) {
      console.error('获取章节列表失败:', error)
      // 继续尝试导入，章节匹配失败时会创建新章节
    }

    // 首先创建所有章节
    for (let i = 0; i < pendingFolders.length; i++) {
      const folderInfo = pendingFolders[i]
      if (!folderInfo) {
        continue
      }

      // 查找是否存在同名章节
      const existingChapter = existingChapters.find(
        (chapter: any) => chapter.title === folderInfo.name,
      )

      let periodsId: number

      try {
        if (existingChapter) {
          // 章节已存在，获取详情获取periods_id
          const chapterDetail = await useApi.course.chapter.read(existingChapter.id)
          periodsId = chapterDetail.data?.course_period?.id
          if (!periodsId) {
            throw new Error('获取课时信息失败')
          }
          Message.info(`章节 "${folderInfo.name}" 已存在，跳过创建`)
        }
        else {
          // 构建请求数据
          const saveData = {
            title: folderInfo.name,
            parent_id: currentParentId.value,
            course_basis_id: currentCourseBasisId.value,
          }

          // 参考handleAddEditData构建course_period数据
          handleAddEditData(saveData)

          // 创建章节
          const chapterResult = await useApi.course.chapter.save(saveData)

          // 调用read接口获取periods_id
          const chapterDetail = await useApi.course.chapter.read(chapterResult.data.id)
          periodsId = chapterDetail.data?.course_period?.id
          if (!periodsId) {
            throw new Error('获取课时信息失败')
          }
        }

        // 上传文件夹中的所有文件
        await uploadFolderFiles(folderInfo, periodsId)

        // 显示进度
        Message.info(`已处理 ${i + 1}/${totalCount} 个文件夹`)
      }
      catch (error) {
        folderInfo.status = 'error'
        folderInfo.error = (error as Error).message || '创建章节失败'
        Message.error(`文件夹 ${folderInfo.name} 创建失败: ${(error as Error).message || '未知错误'}`)
      }
    }

    // 统计结果
    const finalSuccessFolders = folderList.value.filter(item => item.status === 'success')
    const finalSuccessCount = finalSuccessFolders.length

    if (finalSuccessCount === totalCount) {
      Message.success(`所有文件夹导入成功 (${finalSuccessCount}/${totalCount})`)
      emit('success', folderList.value)
    }
    else if (finalSuccessCount > 0) {
      Message.warning(`部分文件夹导入成功，成功 ${finalSuccessCount}/${totalCount}`)
      emit('success', folderList.value.filter(item => item.status === 'success'))
    }
    else {
      Message.error('所有文件夹导入失败')
    }
  }
  catch (error) {
    Message.error('文件夹导入过程中发生错误')
    console.error(error)
  }
  finally {
    loading.value = false
  }
}

// 获取文件夹状态颜色
function getStatusColor(status: FolderInfo['status']): string {
  switch (status) {
    case 'pending':
      return 'var(--color-neutral-6)'
    case 'processing':
      return 'rgb(var(--primary-6))'
    case 'success':
      return 'rgb(var(--success-6))'
    case 'error':
      return 'rgb(var(--danger-6))'
    default:
      return 'var(--color-neutral-6)'
  }
}

// 获取文件夹状态文本
function getStatusText(status: FolderInfo['status']): string {
  switch (status) {
    case 'pending':
      return '等待导入'
    case 'processing':
      return '导入中'
    case 'success':
      return '导入成功'
    case 'error':
      return '导入失败'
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

function openModal(courseBasisId: number, parentId?: number) {
  currentCourseBasisId.value = courseBasisId
  currentParentId.value = parentId || 0
  showModal.value = true
  // 清空之前的数据
  clearAllFolders()
}

// 构建新增/编辑表单数据
function handleAddEditData(form: any) {
  form.course_period ??= {}
  form?.teacher_id?.[0] && (form.course_period.teacher_id = form.teacher_id[0])
  form?.qiniu_url && (form.course_period.qiniu_url = form.qiniu_url)
  form?.hits && (form.course_period.hits = form.hits)
  form?.is_free !== undefined && (form.course_period.is_free = form.is_free)
  if (form.subject_id) {
    form.course_period.subject_id = form.subject_id
    form.course_period.subject_name = dictStore.getDict?.subject.getTitle(form.subject_id)
  }
}

function handleClose() {
  clearAllFolders()
}

// 暴露给父组件的方法
defineExpose({
  openModal,
})
</script>

<template>
  <a-modal
    v-model:visible="showModal" title="导入文件夹" :width="800" v-bind="$attrs" :on-before-ok="handleOk"
    :hide-cancel="true" :closable="false" ok-text="完成" :ok-loading="loading" :mask-closable="false" @close="handleClose"
  >
    <div class="import-folder">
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
              拖拽文件夹到此处，或点击选择文件夹
            </p>
            <p class="text-sm text-gray-500">
              支持任意格式与大小
            </p>
          </div>
        </div>

        <!-- 隐藏的文件输入 - 支持文件夹选择 -->
        <input ref="uploadInput" type="file" multiple webkitdirectory directory class="hidden" @change="handleFileSelect">
      </div>

      <!-- 文件夹列表 -->
      <div v-if="folderList.length > 0" class="folder-list">
        <div class="list-header">
          <h3 class="list-title">
            文件夹列表 ({{ folderList.length }}) | 文件数 ({{ totalFileCount }})
          </h3>
          <a-button size="mini" type="text" :disabled="loading" @click="clearAllFolders">
            清空全部
          </a-button>
        </div>

        <div class="folder-items">
          <div v-for="folderInfo in folderList" :key="folderInfo.id" class="folder-item">
            <div class="folder-info">
              <div class="folder-icon">
                📂
              </div>
              <div class="folder-details">
                <p class="folder-name">
                  {{ folderInfo.name }}
                </p>
                <p class="folder-size">
                  {{ folderInfo.files.length }} 个文件
                </p>
              </div>
            </div>

            <div class="folder-status">
              <span class="status-text" :style="{ color: getStatusColor(folderInfo.status) }">
                {{ getStatusText(folderInfo.status) }}
              </span>

              <!-- 上传进度条 -->
              <a-progress
                v-if="folderInfo.status === 'processing'"
                :percent="folderInfo.progress"
                size="small"
                :show-text="false"
                class="folder-progress"
              />

              <!-- 错误信息 -->
              <p v-if="folderInfo.error" class="error-text">
                {{ folderInfo.error }}
              </p>
            </div>

            <div class="folder-actions">
              <a-button v-if="folderInfo.status === 'pending'" size="mini" type="text" @click="removeFolder(folderInfo.id)">
                🗑️
              </a-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div v-if="folderList.length > 0" class="action-buttons">
        <a-space>
          <a-button :disabled="loading" @click="clearAllFolders">
            清空
          </a-button>
          <a-button type="primary" :disabled="loading" @click="startImport">
            开始导入
          </a-button>
        </a-space>
      </div>
    </div>
  </a-modal>
</template>

<style scoped>
@import '@/style/tailwind.css';

.import-folder {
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

.folder-list {
  @apply mt-6;
}

.list-header {
  @apply flex justify-between items-center mb-4;
}

.list-title {
  @apply text-lg font-medium;
}

.folder-items {
  @apply space-y-3 max-h-96 overflow-y-auto;
}

.folder-item {
  @apply flex items-center justify-between p-3 border border-gray-200 rounded-lg;
}

.folder-info {
  @apply flex items-center space-x-3 flex-1 min-w-0;
}

.folder-icon {
  @apply text-gray-400 flex-shrink-0 text-2xl;
}

.folder-details {
  @apply min-w-0;
}

.folder-name {
  @apply font-medium text-gray-900 truncate;
}

.folder-size {
  @apply text-sm text-gray-500;
}

.folder-status {
  @apply flex flex-col items-end space-y-1 min-w-0 flex-1;
}

.status-text {
  @apply text-sm font-medium;
}

.folder-progress {
  @apply w-32;
}

.error-text {
  @apply text-xs text-red-500;
}

.folder-actions {
  @apply ml-3 flex-shrink-0;
}

.action-buttons {
  @apply mt-6 flex justify-center;
}

:deep(.arco-btn) {
  @apply min-w-20;
}
</style>
