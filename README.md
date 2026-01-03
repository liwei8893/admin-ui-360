# Admin UI 360

一个现代化的后台管理界面，基于 Vue 3、Vite、Pinia 和 Arco Design 构建。

## 项目简介

Admin UI 360 是一个功能丰富的中后台管理系统前端模板，采用最新的前端技术栈构建。该项目专为适配 MineAdmin 后台权限管理系统而设计，提供了完整的权限管理、数据可视化、表单处理等功能。

## 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite 8
- **状态管理**: Pinia
- **UI 库**: Arco Design 2.57.0
- **语言**: TypeScript
- **HTTP 客户端**: Axios
- **图表库**: ECharts
- **国际化**: Vue I18n
- **路由**: Vue Router 4

## 功能特性

- **权限管理**: 完善的权限控制和路由管理
- **多语言支持**: 基于 vue-i18n 的国际化解决方案
- **主题定制**: 可扩展的主题系统
- **布局模式**: 支持多种布局方式
- **CRUD 系统**: 基于 JSON 配置的快速数据操作界面
- **表单系统**: 灵活的表单配置系统
- **数据可视化**: 集成 ECharts 图表展示
- **富文本编辑器**: 集成 TinyMCE 编辑器
- **代码编辑器**: 集成 Monaco Editor
- **文件上传**: 集成七牛云文件上传
- **拖拽功能**: 支持拖拽排序组件

## 项目结构

```
src/
├── api/              # API 接口定义
├── assets/           # 静态资源
├── components/       # 公共组件
├── composables/      # 组合式 API
├── config/           # 项目配置
├── directives/       # 自定义指令
├── enums/            # 枚举定义
├── hooks/            # 自定义 Hook
├── i18n/             # 国际化配置
├── layout/           # 页面布局
├── router/           # 路由配置
├── store/            # Pinia 状态管理
├── style/            # 样式文件
├── types/            # 类型定义
├── utils/            # 工具函数
├── views/            # 页面组件
├── ws-serve/         # WebSocket 服务
├── App.vue           # 根组件
└── main.ts           # 入口文件
```

## 安装与运行

### 环境要求

- Node.js >= 22.17.0
- pnpm

### 安装步骤

1. 克隆项目
```bash
git clone <your-repo-url>
```

2. 进入项目目录
```bash
cd admin-ui-360
```

3. 安装依赖
```bash
pnpm install
```

4. 启动开发服务器
```bash
pnpm dev
```

5. 构建生产版本
```bash
pnpm build
```

## 环境配置

项目支持多个环境配置：

- `.env.development` - 开发环境
- `.env.production` - 生产环境
- `.env.docker` - Docker 环境

## 主要依赖

- `@arco-design/web-vue` - UI 组件库
- `vue` - 前端框架
- `pinia` - 状态管理
- `vue-router` - 路由管理
- `axios` - HTTP 客户端
- `echarts` - 图表库
- `vue-i18n` - 国际化
- `monaco-editor` - 代码编辑器
- `tinymce` - 富文本编辑器

## 开发规范

- 代码风格遵循 ESLint 配置
- 使用 TypeScript 进行类型检查
- 组件采用单文件组件 (SFC) 格式
- 使用 Composition API 进行逻辑组织

## 部署

构建后的文件位于 `dist/` 目录，可部署到任何静态文件服务器。

## 许可证

MIT