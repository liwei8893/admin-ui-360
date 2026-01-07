# Admin UI 360 - iFlow 上下文文档

## 项目概述

Admin UI 360 是一个功能丰富的现代化后台管理系统前端模板，专为适配 MineAdmin 后台权限管理系统而设计。该项目采用最新的前端技术栈构建，提供了完整的权限管理、数据可视化、表单处理等功能。

**项目名称**: MineAdmin Vue (admin-ui-360)
**版本**: 1.1.0
**许可证**: MIT
**Git仓库**: git@gitee.com:ZQ_mayun/admin-ui-360.git

## 技术栈

- **框架**: Vue 3.5.26 (Composition API)
- **构建工具**: Vite 8.0.0-beta.4
- **状态管理**: Pinia 3.0.4 + pinia-plugin-persistedstate
- **UI 库**: Arco Design 2.57.0
- **语言**: TypeScript 5.9.3
- **HTTP 客户端**: Axios 1.13.2
- **图表库**: ECharts 6.0.0
- **国际化**: Vue I18n 11.2.7
- **路由**: Vue Router 4.6.4
- **样式**: TailwindCSS 4.1.18 + Less 4.5.1
- **代码编辑器**: Monaco Editor 0.55.1
- **富文本编辑器**: TinyMCE 7.9.1
- **包管理器**: pnpm
- **Node 版本**: 22.17.0 (使用 Volta 管理)

## 核心功能

- **权限管理**: 完善的权限控制和路由管理，基于 Token 的身份验证
- **多语言支持**: 基于 vue-i18n 的国际化解决方案（中文/英文）
- **主题定制**: 支持明/暗模式切换，可扩展的多皮肤主题系统
- **布局模式**: 支持多种布局方式
- **CRUD 系统**: 基于 JSON 配置的快速数据操作界面
- **表单系统**: 灵活的表单配置系统
- **数据可视化**: 集成 ECharts 图表展示
- **富文本编辑器**: 集成 TinyMCE 编辑器
- **代码编辑器**: 集成 Monaco Editor
- **文件上传**: 集成七牛云文件上传
- **拖拽功能**: 支持拖拽排序组件
- **WebSocket**: 实时消息推送服务

## 项目结构

```
src/
├── api/              # API 接口定义（按模块分类）
│   ├── ai/           # AI 相关接口
│   ├── commerce/     # 电商模块接口
│   ├── course/       # 课程模块接口
│   ├── common.ts     # 通用接口
│   ├── doc.ts        # 文档接口
│   ├── login.ts      # 登录接口
│   └── ...
├── assets/           # 静态资源
│   ├── 404.svg
│   ├── login_picture.svg
│   ├── userBanner.jpg
│   └── ma-icons/     # 自定义图标
├── components/       # 公共组件
│   ├── basic/        # 基础组件
│   ├── ma-crud/      # CRUD 组件
│   ├── ma-form/      # 表单组件
│   ├── ma-upload/    # 上传组件
│   └── ...
├── composables/      # 组合式 API
│   └── useHttp.ts    # HTTP 请求钩子
├── config/           # 项目配置
│   ├── column.ts     # 列配置
│   ├── crud.ts       # CRUD 配置
│   ├── map.ts        # 地图配置
│   ├── skins.ts      # 皮肤配置
│   └── upload.ts     # 上传配置
├── directives/       # 自定义指令
│   ├── auth/         # 权限指令
│   ├── copy/         # 复制指令
│   └── role/         # 角色指令
├── enums/            # 枚举定义
│   ├── httpEnum.ts   # HTTP 枚举
│   └── staEnum.ts    # 统计枚举
├── hooks/            # 自定义 Hook
│   └── useChart.ts   # 图表 Hook
├── i18n/             # 国际化配置
│   ├── en/           # 英文语言包
│   └── zh_CN/        # 中文语言包
├── layout/           # 页面布局
│   ├── 404.vue
│   ├── empty.vue
│   ├── index.vue
│   └── components/   # 布局组件
├── router/           # 路由配置
│   ├── homePageRoutes.ts  # 首页路由
│   ├── index.ts           # 路由主文件
│   ├── types.ts           # 路由类型
│   └── webRouter.ts       # Web 路由
├── store/            # Pinia 状态管理
│   ├── modules/      # Store 模块
│   │   ├── app.ts        # 应用状态
│   │   ├── config.ts     # 配置状态
│   │   ├── dict.ts       # 字典状态
│   │   ├── user.ts       # 用户状态
│   │   └── ...
│   └── index.ts
├── style/            # 样式文件
│   ├── animation.less
│   ├── dark.less
│   ├── global.less
│   ├── skin.less
│   ├── tailwind.css
│   └── skins/        # 皮肤样式
├── types/            # 类型定义
│   ├── request.ts    # 请求类型
│   └── users.ts      # 用户类型
├── utils/            # 工具函数
│   ├── common.ts     # 通用工具
│   ├── request.ts    # 请求工具
│   ├── tool.ts       # 工具函数
│   ├── Wsocket.ts    # WebSocket 工具
│   └── src/          # 源码工具
├── views/            # 页面组件
│   ├── ai/           # AI 模块
│   ├── commerce/     # 电商模块
│   ├── course/       # 课程模块
│   ├── dashboard/    # 仪表盘
│   ├── login.vue     # 登录页
│   └── ...
├── ws-serve/         # WebSocket 服务
│   └── message.ts
├── App.vue           # 根组件
└── main.ts           # 入口文件
```

## 构建和运行

### 环境要求

- Node.js >= 22.17.0 (使用 Volta 管理)
- pnpm

### 安装依赖

```bash
pnpm install
```

### 开发命令

```bash
# 启动开发服务器
pnpm dev

# 预览构建结果
pnpm preview
```

### 构建命令

```bash
# 构建生产版本
pnpm build

# 构建 Docker 版本
pnpm build-docker
```

### 代码质量检查

```bash
# TypeScript 类型检查
pnpm check-type

# ESLint 代码检查和修复
pnpm lint
```

## 环境配置

项目支持多个环境配置，位于项目根目录：

- `.env` - 默认环境配置
- `.env.development` - 开发环境
- `.env.production` - 生产环境
- `.env.docker` - Docker 环境

### 关键环境变量

```bash
# 应用环境
VITE_APP_ENV=development

# 后端 API 地址
VITE_APP_BASE_URL=http://127.0.0.1:9501

# WebSocket 地址
VITE_APP_WS_URL=ws://127.0.0.1:9502/message.io

# 代理前缀
VITE_APP_PROXY_PREFIX=/dev

# 是否开启代理
VITE_APP_OPEN_PROXY=true

# Token 前缀
VITE_APP_TOKEN_PREFIX=token

# 应用标题
VITE_APP_TITLE=MineAdmin

# 应用端口
VITE_APP_PORT=5173
```

## 开发规范

### 代码风格

- 使用 ESLint 进行代码检查，配置基于 `@antfu/eslint-config`
- 集成 TailwindCSS 4，使用 `eslint-plugin-better-tailwindcss` 插件
- 忽略文件：`public/` 和 `src/main.ts`

### TypeScript 配置

- 继承自 `@vue/tsconfig/tsconfig.dom.json`
- 模块解析模式：`bundler`
- 路径别名：
  - `@/*` → `src/*`
  - `@cps/*` → `src/components/*`
  - `#/*` → `types/*`
- 允许 JavaScript 文件
- 关闭隐式 any 检查 (`noImplicitAny: false`)

### 组件开发

- 使用单文件组件 (SFC) 格式
- 采用 Composition API 进行逻辑组织
- 组件命名使用 PascalCase
- 自动导入 Vue API 和组件（通过 `unplugin-auto-import` 和 `unplugin-vue-components`）

### 路由规范

- 使用 Hash 模式路由
- 路由守卫实现权限控制
- 白名单路由：`login`、`mineDoc`
- 使用 NProgress 显示页面加载进度

### 状态管理

- 使用 Pinia 进行状态管理
- 支持状态持久化（`pinia-plugin-persistedstate`）
- Store 模块：
  - `app` - 应用状态（语言、主题、皮肤等）
  - `config` - 配置状态
  - `dict` - 字典状态
  - `user` - 用户状态
  - `tag` - 标签页状态
  - `keepAlive` - 页面缓存状态
  - `message` - 消息状态
  - `iframe` - iframe 状态
  - `doc` - 文档状态

### HTTP 请求规范

- 基于 Axios 封装，提供统一的请求方法
- 请求拦截器：自动添加 Token 和语言设置
- 响应拦截器：统一错误处理和消息提示
- 支持文件下载
- 错误码处理：
  - 200 - 成功
  - 401 - 登录过期，跳转登录页
  - 403 - 无权限
  - 404 - 资源不存在
  - 500 - 服务器错误

### 国际化

- 使用 Vue I18n 实现多语言支持
- 支持语言：中文（zh_CN）、英文（en）
- 语言包位于 `src/i18n/` 目录
- 与 Arco Design 国际化集成

### 主题系统

- 支持明/暗模式切换
- 支持多皮肤主题
- 皮肤样式位于 `src/style/skins/` 目录
- 通过 `document.body.setAttribute()` 设置主题和皮肤

## 关键文件说明

### 入口文件

- **src/main.ts** - 应用入口，初始化 Vue 应用、注册插件和全局组件
- **src/App.vue** - 根组件，配置 Arco Design 国际化和主题

### 路由配置

- **src/router/index.ts** - 路由主文件，包含路由守卫和权限控制
- **src/router/webRouter.ts** - Web 路由定义
- **src/router/homePageRoutes.ts** - 首页路由

### 状态管理

- **src/store/index.ts** - Pinia 实例和 Store 导出
- **src/store/modules/** - 各个 Store 模块

### 工具函数

- **src/utils/request.ts** - HTTP 请求封装
- **src/utils/tool.ts** - 通用工具函数
- **src/utils/common.ts** - 通用函数库
- **src/utils/Wsocket.ts** - WebSocket 工具

### 配置文件

- **vite.config.ts** - Vite 构建配置
- **tsconfig.json** - TypeScript 配置
- **eslint.config.js** - ESLint 配置
- **tailwindcss** - TailwindCSS 配置（在 vite-config 中）

## 开发注意事项

### 自动导入

项目配置了自动导入，以下内容无需手动导入：

- Vue API（ref, computed, watch 等）
- Arco Design 组件
- 项目内组件（`@cps/*`）
- Vue Router API
- Pinia API

### 全局工具

在 main.ts 中注册了全局工具函数：

- `$tool` - 工具函数集合
- `$common` - 通用函数集合

### 图标系统

- 使用 Arco Design 图标库
- 支持自定义图标（`@/assets/ma-icons`）
- 自定义图标命名规范：`MaIcon{IconName}`

### API 接口开发

- API 接口定义位于 `src/api/` 目录
- 按模块分类组织
- 使用统一的请求方法

## 部署

构建后的文件位于 `dist/` 目录，可部署到任何静态文件服务器。

### Docker 部署

```bash
# 构建 Docker 版本
pnpm build-docker

# 使用 Dockerfile 部署
```

## 相关链接

- **MineAdmin 官网**: https://www.mineadmin.com
- **MineAdmin 文档**: https://doc.mineadmin.com
- **MineAdmin Gitee**: https://gitee.com/xmo/MineAdmin
- **MineAdmin-Vue Gitee**: https://gitee.com/xmo/MineAdmin-Vue