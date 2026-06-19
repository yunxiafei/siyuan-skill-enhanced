<div align="center">
  <h1>📝 思源笔记增强版命令行工具</h1>
  <p><strong>siyuan-skill-enhanced</strong> — 思源笔记全功能 CLI 工具</p>
  <p>
    <a href="https://github.com/yunxiafei/siyuan-skill-enhanced">
      <img src="https://img.shields.io/badge/version-2.0.0-blue.svg" alt="Version 2.0.0">
    </a>
    <img src="https://img.shields.io/badge/Node.js-%3E%3D14-green.svg" alt="Node.js >= 14">
    <img src="https://img.shields.io/badge/思源笔记-%3E%3D3.6.0-orange.svg" alt="SiYuan >= 3.6.0">
    <img src="https://img.shields.io/badge/license-MIT-purple.svg" alt="MIT License">
    <img src="https://img.shields.io/badge/API_覆盖-51%2F51-success.svg" alt="API Coverage 51/51">
    <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
  </p>
  <p>
    <a href="#-功能特性">功能特性</a> •
    <a href="#-快速开始">快速开始</a> •
    <a href="#-命令速查">命令速查</a> •
    <a href="#-环境变量配置">环境变量配置</a> •
    <a href="#-配置说明">配置说明</a> •
    <a href="#-项目结构">项目结构</a>
  </p>
</div>

> **将思源笔记官方 API 全部 51 个端点封装为优雅的命令行接口**，支持笔记本管理、文档 CRUD、块级操作、语义搜索、NLP 分析等完整功能。适合开发者、AI Agent、以及追求效率的思源笔记重度用户。

---

## ✨ 功能特性

### 📋 全栈笔记管理

| 类别 | 功能 | 说明 |
|------|------|------|
| 📚 **笔记本管理** | 列出 / 创建 / 删除 / 重命名 / 配置 | 完整的笔记本生命周期管理 |
| 📄 **文档操作** | 创建 / 读取 / 更新 / 删除 / 移动 / 重命名 | 支持三种创建模式（父ID / 路径 / 目录） |
| 🧱 **块级操作** | 插入 / 更新 / 删除 / 移动 / 折叠 / 引用转移 | 精确到块的粒度控制 |
| 🔍 **多模式搜索** | 传统 / 关键词 / 语义 / 混合 | 四引擎搜索，满足不同场景 |
| 🧠 **NLP 分析** | 分词 / 关键词提取 / 实体识别 | 内建自然语言处理能力 |
| 🛡️ **多层删除保护** | 全局安全模式 / 文档保护标记 / 确认机制 | 三重防护，防止误删 |
| 🔄 **文件管理** | 上传 / 下载 / 重命名 / 删除资源文件 | 完整的附件操作支持 |
| 📦 **导出工具** | 批量导出资源文件 | 便捷的内容迁移 |
| 🔔 **通知推送** | 消息通知 / 错误通知 | 与思源笔记消息系统集成 |
| 🎨 **属性与样式** | 文档图标 / 标签 / 自定义属性 / 折叠状态 | 丰富的内容元数据管理 |

### 🔑 核心优势

- **全覆盖** — 思源官方 API 全部 **51 个端点**，无一遗漏
- **极简别名** — 短命令别名（`nb`、`bg`、`bu`、`bd` 等），高效操作
- **智能解析** — 任意参数顺序，自动识别选项和位置参数
- **路径支持** — 文档路径与 ID 双模式，`--path` 随心导航
- **文件加载** — 支持 `--file` 从文件读取内容，突破命令行长度限制
- **自动重名检测** — 创建 / 移动 / 重命名时自动检查冲突
- **跨平台** — Linux / macOS / Windows 全平台支持
- **配置优先级** — 环境变量 > config.json > 默认值，灵活覆盖

---

## 🚀 快速开始

### 环境要求

| 依赖 | 最低版本 | 说明 |
|------|----------|------|
| **Node.js** | >= 14.0.0 | 运行时环境 |
| **思源笔记** | >= 3.6.0 | 运行中的本地实例（需开启网络伺服） |

### 安装

```bash
# 1. 克隆仓库
git clone https://github.com/yunxiafei/siyuan-skill-enhanced.git
cd siyuan-skill-enhanced

# 2. 安装依赖
npm install

# 3. 配置环境变量（三种方式选一）

# 方式 A：临时设置（推荐首次测试）
export SIYUAN_BASE_URL="http://localhost:6806"
export SIYUAN_TOKEN="你的API令牌"
export SIYUAN_DEFAULT_NOTEBOOK="你的笔记本ID"

# 方式 B：复制配置文件
cp config.example.json config.json
# 编辑 config.json 填入上述信息

# 4. 验证安装
node siyuan.js notebooks
```

### 快速上手

```bash
# 查看所有命令
node siyuan.js help

# 查看特定命令帮助
node siyuan.js help search
node siyuan.js help create

# 列出笔记本
node siyuan.js nb

# 创建文档
node siyuan.js create "我的第一篇笔记" "这是内容" --parent-id <notebook-id>

# 搜索内容
node siyuan.js search "关键词" --mode hybrid

# 查看文档结构
node siyuan.js ls <notebook-id> --depth 3
```

---

## 🔧 环境变量配置

### 必需配置

| 变量 | 说明 | 示例 |
|------|------|------|
| `SIYUAN_BASE_URL` | 思源笔记 API 地址 | `http://localhost:6806` |
| `SIYUAN_TOKEN` | API 认证令牌 | 从思源设置 → 关于中获取 |
| `SIYUAN_DEFAULT_NOTEBOOK` | 默认笔记本 ID | `20260227231831-yq1lxq2` |

### 可选配置

#### 权限控制

| 变量 | 说明 | 可选值 | 默认值 |
|------|------|--------|--------|
| `SIYUAN_PERMISSION_MODE` | 权限模式 | `all` / `whitelist` / `blacklist` | `all` |
| `SIYUAN_NOTEBOOK_LIST` | 可操作的笔记本 ID 列表 | 逗号分隔或 JSON 数组 | `[]` |

#### 删除保护

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `SIYUAN_DELETE_SAFE_MODE` | 安全模式（禁止删除） | `true` |
| `SIYUAN_DELETE_REQUIRE_CONFIRMATION` | 删除需标题确认 | `false` |

#### TLS 安全

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `SIYUAN_TLS_ALLOW_SELF_SIGNED` | 允许自签名证书 | `false` |
| `SIYUAN_TLS_ALLOWED_HOSTS` | 允许的主机列表 | `localhost` |

#### 向量搜索（可选功能）

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `QDRANT_URL` | Qdrant 向量数据库地址 | `http://localhost:6333` |
| `QDRANT_API_KEY` | Qdrant API 密钥 | `""` |
| `QDRANT_COLLECTION_NAME` | 集合名称 | `siyuan` |
| `OLLAMA_BASE_URL` | Ollama 服务地址 | `http://localhost:11434` |
| `OLLAMA_EMBED_MODEL` | Embedding 模型名称 | `nomic-embed-text` |
| `EMBEDDING_MODEL` | 自定义 Embedding 模型端点 | — |
| `EMBEDDING_BASE_URL` | 自定义 Embedding 服务地址 | — |
| `EMBEDDING_DIMENSION` | 向量维度 | `768` |
| `EMBEDDING_BATCH_SIZE` | 批处理大小 | `5` |
| `SIYUAN_EMBEDDING_MAX_CONTENT_LENGTH` | 内容分块阈值（字符） | `4000` |
| `SIYUAN_EMBEDDING_MAX_CHUNK_LENGTH` | 单块最大长度 | `4000` |
| `SIYUAN_EMBEDDING_MIN_CHUNK_LENGTH` | 单块最小长度 | `200` |
| `HYBRID_DENSE_WEIGHT` | 语义搜索权重（混合模式） | `0.7` |
| `HYBRID_SPARSE_WEIGHT` | 关键词搜索权重（混合模式） | `0.3` |
| `HYBRID_SEARCH_LIMIT` | 搜索结果数量上限 | `20` |

#### NLP 配置

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `NLP_LANGUAGE` | NLP 语言 | `zh` |
| `NLP_EXTRACT_ENTITIES` | 启用实体识别 | `true` |
| `NLP_EXTRACT_KEYWORDS` | 启用关键词提取 | `true` |

### 配置优先级

```
环境变量 (最高) → config.json → 代码默认值 (最低)
```

---

## 📖 命令速查

### 笔记本管理

| 操作 | 命令 | 别名 |
|------|------|------|
| 列出笔记本 | `notebooks` | `nb` |
| 创建笔记本 | `create-notebook <名称>` | `create-nb` |
| 删除笔记本 | `delete-notebook <ID>` | `rm-nb` |
| 重命名笔记本 | `rename-notebook <ID> <新名称>` | `rename-nb` |
| 设置笔记本配置 | `set-notebook-conf <ID> --conf <JSON>` | `pre-nb-conf` |

### 文档操作

| 操作 | 命令 | 别名 | 关键参数 |
|------|------|------|----------|
| 查看文档结构 | `structure [ID]` | `ls` | `--depth`, `--path` |
| 查看文档内容 | `content [ID]` | `cat` | `--format`, `--path`, `--raw` |
| 获取文档信息 | `get-doc-info <ID>` | `info` | `--format` |
| **创建文档** | `create <标题> [内容]` | `new` | `--parent-id` / `--path` / `--force` |
| **更新文档** | `update-document <ID> <内容>` | `update`, `edit` | `--file`（从文件读取） |
| 删除文档 | `delete-document <ID>` | `delete`, `rm` | `--confirm-title` |
| 移动文档 | `move-document <ID> <目标ID>` | `move`, `mv` | `--new-title` |
| 重命名文档 | `rename-document <ID> <新标题>` | `rename` | — |
| 保护文档 | `protect-document <ID>` | `protect` | `--on` / `--off` / `--remove` |
| 检查文档存在 | `check-exists` | `exists`, `check` | `--title`, `--path` |
| 路径-ID转换 | `convert-path <路径>` | `convert`, `path` | `--to-id` / `--to-path` |

> ⚠️ **关键注意**：`update` 接受**文档 ID**，`block-update`（`bu`）接受**块 ID**，不可混用。

### 块操作

| 操作 | 命令 | 别名 | 说明 |
|------|------|------|------|
| 获取块信息 | `block-get <ID>` | `bg` | `--mode kramdown` 查看块结构 |
| 更新块内容 | `block-update <ID> <内容>` | `bu` | 块粒度精确修改 |
| 插入块 | `block-insert <内容>` | `bi` | `--parent-id`, `--next-id` |
| 删除块 | `block-delete <ID>` | `bd` | 删除单个块 |
| 移动块 | `block-move <ID>` | `bm` | `--parent-id`, `--next-id` |
| 折叠/展开 | `block-fold <ID>` | `bf`, `buu` | `--fold`, `--unfold` |
| 插入前置子块 | `prepend-block <父ID> <内容>` | `prepend-b` | — |
| 插入后置子块 | `append-block <父ID> <内容>` | `append-b` | — |
| 展开块 | `unfold-block <ID>` | `unfold` | — |
| 转移块引用 | `block-transfer-ref <源ID> <目标ID>` | `btr` | — |
| 设置标签 | `tags <ID>` | `st` | `--tags "A,B,C"` |
| 管理属性 | `block-attrs <ID>` | `ba`, `attrs` | `--set`, `--get`, `--remove` |
| 设置图标 | `icon <ID>` | `set-icon` | `--emoji`, `--get`, `--remove` |

### 搜索与工具

| 操作 | 命令 | 别名 | 说明 |
|------|------|------|------|
| 搜索内容 | `search-content <查询>` | `search`, `find` | `--mode legacy\|keyword\|semantic\|hybrid` |
| 索引文档 | `index-documents` | `index` | 增量索引至向量数据库 |
| NLP 分析 | `nlp-analyze <文本>` | `nlp` | `--tasks tokenize,keywords,entities` |
| 推送消息 | `push-msg <消息>` | `notify` | `--type` 通知类型 |
| 推送错误 | `push-err-msg <错误>` | `notify-err` | — |
| 渲染模板 | `render-template <模板>` | `tpl-render` | — |
| 渲染 Sprig | `render-sprig <模板>` | `sprig` | Sprig 模板引擎 |

### 文件管理

| 操作 | 命令 | 别名 |
|------|------|------|
| 获取文件 | `get-file <路径>` | `cat-file` |
| 写入文件 | `put-file <路径>` | `write-file` |
| 删除文件 | `remove-file <路径>` | `del-file` |
| 重命名文件 | `rename-file <旧路径> <新路径>` | `ren-file` |
| 上传资源 | `upload-asset <路径>` | — |
| 导出资源 | `export-resources` | `export-zip` |

### 搜索模式对比

| 模式 | 引擎 | 适用场景 | 依赖 |
|------|------|----------|------|
| `legacy` | SQL LIKE | 精确关键词匹配 | 无额外依赖 |
| `keyword` | BM25 + N-gram | 中文关键词/短语匹配 | 无额外依赖 |
| `semantic` | 向量语义 | 同义词、概念级语义搜索 | Qdrant + Ollama |
| `hybrid` (默认) | 稠密 + 稀疏融合 | 综合搜索，兼顾精度与召回 | Qdrant + Ollama |

---

## ⚙️ 配置说明

### 配置文件 (`config.json`)

```json
{
  "baseURL": "http://localhost:6806",
  "token": "your-api-token",
  "timeout": 10000,
  "permissionMode": "all",
  "notebookList": [],
  "deleteProtection": {
    "safeMode": true,
    "requireConfirmation": false
  },
  "tls": {
    "allowSelfSignedCerts": false,
    "allowedHosts": ["localhost"]
  }
}
```

### 删除保护机制

工具默认启用**三层删除保护**，防止误删重要文档：

| 层级 | 保护方式 | 默认状态 | 绕过方式 |
|------|----------|----------|----------|
| 🥇 全局安全模式 | 禁止所有删除操作 | **启用** | 设置 `deleteProtection.safeMode: false` |
| 🥈 文档保护标记 | 通过 `custom-protected` 属性保护单个文档 | 可选 | 使用 `protect` 命令移除标记 |
| 🥉 删除确认机制 | 删除需提供文档标题确认 | 可选 | 传 `--confirm-title "标题"` |

> ⚠️ Agent 禁止自动修改 `deleteProtection.safeMode` 配置。如需关闭安全模式，请用户手动编辑 `config.json`。

---

## 📁 项目结构

```
siyuan-skill-enhanced/
├── siyuan.js                  # CLI 入口文件
├── index.js                   # SiyuanSkill 核心类
├── config.js                  # 配置管理器
├── connector.js               # API 连接器
├── config.json                # 配置文件（用户自定义）
├── config.example.json        # 配置示例模板
├── _meta.json                 # 元数据文件
├── SKILL.md                   # 技能文档（Hermes Agent）
├── README.md                  # 项目介绍（本文件）
├── commands/                  # CLI 命令实现
│   ├── index.js               # 命令注册表（40+ 命令）
│   ├── create-document.js     # 创建文档
│   ├── update-document.js     # 更新文档
│   ├── delete-document.js     # 删除文档
│   ├── search-content.js      # 搜索内容
│   ├── block-get.js           # 获取块信息
│   ├── block-update.js        # 更新块内容
│   └── ...                    # 更多命令
├── lib/                       # 核心业务逻辑
│   ├── notebook-manager.js    # 笔记本管理
│   ├── document-manager.js    # 文档管理
│   ├── search-manager.js      # 搜索管理器
│   ├── embedding-manager.js   # 向量嵌入管理器
│   ├── vector-manager.js      # 向量数据库管理器
│   ├── nlp-manager.js         # NLP 分析管理器
│   ├── file-manager.js        # 文件管理器
│   ├── export-manager.js      # 导出管理器
│   ├── template-manager.js    # 模板渲染管理器
│   ├── notification-manager.js# 通知管理器
│   └── block-operator.js      # 块操作器
├── utils/                     # 工具函数
│   ├── delete-protection.js   # 删除保护机制
│   ├── validator.js           # 输入验证器
│   ├── permission.js          # 权限控制
│   ├── formatter.js           # 输出格式化
│   └── block-helper.js        # 块辅助函数
├── references/                # 详细文档
│   ├── config/                # 配置文档
│   │   ├── setup.md           # 安装配置指南
│   │   ├── environment.md     # 环境变量说明
│   │   └── advanced.md        # 进阶配置
│   ├── commands/              # 命令文档（每命令独立文件）
│   │   ├── create.md          # 创建文档详解
│   │   ├── search.md          # 搜索模式详解
│   │   ├── nlp.md             # NLP 分析详解
│   │   ├── block-control.md   # 块操作详解
│   │   └── ...                # 更多命令文档
│   └── advanced/              # 高级主题
│       ├── best-practices.md  # 最佳实践
│       ├── vector-search.md   # 向量搜索配置
│       ├── delete-protection.md # 删除保护详解
│       ├── writing-guide.md   # 内容格式规范
│       └── usage-guide.md     # 使用技巧与故障排除
└── scripts/
    └── validate_skill.py      # 技能文档校验脚本
```

---

## 🧩 相关资源

| 资源 | 链接 | 说明 |
|------|------|------|
| **思源笔记官网** | [b3log.org/siyuan](https://b3log.org/siyuan/) | 思源笔记官方主页 |
| **思源 API 文档** | [github.com/siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 官方 API 参考 |
| **Hermes Agent** | [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com) | AI Agent 框架 |
| **Qdrant** | [qdrant.tech](https://qdrant.tech) | 向量数据库 |
| **Ollama** | [ollama.ai](https://ollama.ai) | 本地 LLM 运行平台 |

### 相关技能

- **`tavily-search`** — 联网搜索增强笔记内容
- **`arxiv`** — 学术论文搜索，结果可直接写入思源笔记

---

## 📜 开源协议

[MIT](LICENSE) © dazexcl (enhanced by Hermes Agent)

---

<div align="center">
  <sub>Built with ❤️ for the SiYuan community</sub>
</div>
