---
name: siyuan-skill-enhanced
slug: siyuan-skill-enhanced
displayName: "SiYuan Note Enhanced CLI Tool"
version: "2.0.0"
description: "SiYuan Note CLI tool — manage notebooks, documents, blocks, search content, set attributes. Use when operating SiYuan Note, creating/updating/deleting documents, searching notes, or managing content structure."
author: dazexcl (enhanced by Hermes Agent)
license: MIT
platforms: [linux, macos, windows]
tags:
  - siyuan
  - note-taking
  - knowledge-base
  - cli
  - api
  - chinese
compatibility: Requires Node.js >= 14, SiYuan >= 3.6.0
homepage: "https://github.com/dazexcl/siyuan-skill"
skillType: "cli"
metadata:
  hermes:
    tags: [siyuan, note-taking, knowledge-base, cli]
    related_skills: [tavily-search, siyuan-enhanced:arxiv-research]
  openclaw:
    emoji: "📝"
    requires:
      bins: [node]
      env: [SIYUAN_BASE_URL, SIYUAN_TOKEN, SIYUAN_DEFAULT_NOTEBOOK]
      optionalEnv: [SIYUAN_TIMEOUT, SIYUAN_PERMISSION_MODE, SIYUAN_NOTEBOOK_LIST, QDRANT_URL, QDRANT_API_KEY, QDRANT_COLLECTION_NAME, OLLAMA_BASE_URL, OLLAMA_EMBED_MODEL, EMBEDDING_MODEL, EMBEDDING_BASE_URL, EMBEDDING_DIMENSION, EMBEDDING_BATCH_SIZE, SIYUAN_EMBEDDING_MAX_CONTENT_LENGTH, SIYUAN_EMBEDDING_MAX_CHUNK_LENGTH, SIYUAN_EMBEDDING_MIN_CHUNK_LENGTH, SIYUAN_SKIP_INDEX_ATTRS, HYBRID_DENSE_WEIGHT, HYBRID_SPARSE_WEIGHT, HYBRID_SEARCH_LIMIT, NLP_LANGUAGE, NLP_EXTRACT_ENTITIES, NLP_EXTRACT_KEYWORDS, SIYUAN_DELETE_SAFE_MODE, SIYUAN_DELETE_REQUIRE_CONFIRMATION, SIYUAN_TLS_ALLOW_SELF_SIGNED, SIYUAN_TLS_ALLOWED_HOSTS]
    primaryEnv: SIYUAN_TOKEN
---

# 思源笔记增强版命令行工具 (siyuan-skill-enhanced)

将思源笔记官方 API 封装为 CLI 命令，支持笔记本管理、文档 CRUD、块级操作、语义搜索。覆盖思源官方 API 全部 51 个端点，默认开启删除保护。

> **环境要求：** Node.js >= 14.0.0，思源笔记 >= 3.6.0

## When to Use

- 用户要求创建/读取/更新/删除思源笔记中的文档或笔记本
- 用户需要在思源笔记中搜索内容（关键词、语义、混合模式）
- 用户需要管理块级内容（插入/更新/移动/删除块）
- 用户需要设置文档属性、图标、标签或折叠状态
- 用户需要在笔记中导航（查看文档结构、路径转换、文档信息）

**Don't use for:**
- 非思源笔记的笔记应用（如 Obsidian、Notion）——使用对应技能
- 需要修改思源笔记配置的操作——配置只能手动修改
- 首次安装设置——引导用户配置环境变量后使用

## Quick Start

```bash
cd /home/xufeifei/skills/siyuan-skill
node siyuan.js <command> [options]
node siyuan.js help <command>   # 查看命令帮助
node siyuan.js --version        # 显示版本
```

### 必需环境变量

| 变量 | 说明 |
|------|------|
| `SIYUAN_BASE_URL` | API 地址（如 `http://localhost:6806`） |
| `SIYUAN_TOKEN` | 思源 API Token |
| `SIYUAN_DEFAULT_NOTEBOOK` | 默认笔记本 ID |

> 完整配置见 [references/config/environment.md](references/config/environment.md)

## Command Categories

### 笔记本管理

| 操作 | 命令 | 别名 |
|------|------|------|
| 列出笔记本 | `notebooks` | `nb` |
| 创建笔记本 | `create-notebook <name>` | `create-nb` |
| 删除笔记本 | `delete-notebook <id>` | `rm-nb` |
| 重命名笔记本 | `rename-notebook <id> <name>` | — |
| 设置笔记本配置 | `set-notebook-conf <id> <key> <val>` | — |

### 文档操作

| 操作 | 命令 | 别名 | 关键参数 |
|------|------|------|----------|
| 查看文档结构 | `get-doc-structure <id>` | `structure`, `ls` | `--depth` |
| 查看文档内容 | `get-doc-content <id>` | `content`, `cat` | — |
| 获取文档信息 | `get-doc-info <id>` | `info` | — |
| 创建文档 | `create-document` | `create`, `new` | `--parent-id` / `--path` / `--force` |
| 更新文档 | `update-document <id> <content>` | `update`, `edit` | `--file`（从文件读取） |
| 删除文档 | `delete-document <id>` | `delete`, `rm` | 需配置删除保护 |
| 移动文档 | `move-document <id> <targetId>` | `move`, `mv` | `--new-title` |
| 重命名文档 | `rename-document <id> <title>` | `rename` | — |
| 保护/取消保护 | `protect-document <id>` | `protect` | `--on` / `--off` |

> 🔑 **关键区分**：`update` 接受文档 ID，`block-update` 接受块 ID——不可混用。

### 块操作

| 操作 | 命令 | 别名 | 说明 |
|------|------|------|------|
| 获取块信息 | `block-get <id>` | `bg` | `--mode kramdown` 查看结构 |
| 更新块内容 | `block-update <id> <content>` | `bu` | 块粒度修改 |
| 插入块 | `block-insert <content>` | `bi` | `--parent-id` / `--next-id` |
| 删除块 | `block-delete <id>` | `bd` | 删除单个块 |
| 移动块 | `block-move <id>` | `bm` | `--parent-id` / `--next-id` |
| 折叠/展开 | `block-fold <id>` | `bf` | `--fold` / `--unfold` |
| 转移引用 | `block-transfer-ref <src> <tgt>` | `btr` | — |
| 设置标签 | `tags <id>` | `st` | `--tags "A,B"` |
| 管理属性 | `block-attrs <id>` | `ba`, `attrs` | `--set` / `--get` / `--remove` |
| 设置图标 | `icon <id>` | `set-icon` | `--emoji` / `--get` / `--remove` |

> 完整命令文档见 [references/commands/block-control.md](references/commands/block-control.md)

### 搜索与工具

| 操作 | 命令 | 别名 | 说明 |
|------|------|------|------|
| 搜索内容 | `search-content <query>` | `search`, `find` | `--mode legacy\|keyword\|semantic\|hybrid` |
| 索引文档 | `index-documents` | `index` | 增量索引（向量搜索） |
| 路径转换 | `convert-path <path>` | `convert`, `path` | `--to-id` / `--to-path` |
| 检查存在 | `check-exists` | `exists`, `check` | `--title` / `--path` |
| NLP 分析 | `nlp-analyze <text>` | `nlp` | `--tasks tokenize,keywords,entities` |
| 推消息 | `push-msg <msg>` | — | `--type` |
| 获取/上传文件 | `get-file` / `put-file` | — | 附件操作 |
| 导出资源 | `export-resources` | — | 批量导出 |

## Core Workflows

### 创建文档

```
1. 检查是否存在 → siyuan exists --title "<标题>"
   ├─ 不存在 → siyuan create "<标题>" "<内容>" --parent-id <id>
   └─ 存在   → 询问用户：覆盖（update）或新建（--force）
```

### 修改文档

```
1. 获取当前内容 → siyuan content <docId>
2. 判断修改范围
   ├─ 全文替换 → siyuan update <docId> "完整新内容"
   └─ 仅修改部分 → siyuan bg <docId> --mode kramdown → 定位目标块 → bu/bd
```

### 三种创建模式

| 模式 | 场景 | 示例 |
|------|------|------|
| 传统模式 | 已知父 ID | `siyuan create "标题" --parent-id <id>` |
| 路径指定 | 多级目录 | `siyuan create --path "笔记本/A/B/C"` |
| 目录下创建 | 批量创建 | `siyuan create --path "笔记本/目录/" "标题"` |

> 详细工作流见 [references/advanced/best-practices.md](references/advanced/best-practices.md)

## 删除保护

**默认禁止删除文档。** 如需启用，用户必须手动在 `config.json` 中配置：

```json
{ "deleteSafeMode": false }
```

> ⚠️ Agent **禁止自动修改此配置**。如删除被阻止，告知用户手动修改或使用 `protect` 命令移除文档保护标记。

保护层级：全局安全模式 → 文档保护标记 → 删除确认机制

## Advanced Features

### 向量搜索（可选）

需配置 `QDRANT_URL` + `OLLAMA_BASE_URL`。支持四种搜索模式：

| 模式 | 引擎 | 适用场景 |
|------|------|----------|
| `legacy` | SQL LIKE | 精确关键词匹配 |
| `keyword` | BM25 + N-gram | 中文关键词匹配 |
| `semantic` | 向量语义 | 同义词、概念搜索 |
| `hybrid` | 稠密 + 稀疏 | 综合搜索（默认） |

```bash
siyuan index                                     # 增量索引
siyuan search "关键词" --mode semantic --threshold 0.7
```

> 详细配置见 [references/advanced/vector-search.md](references/advanced/vector-search.md)

### NLP 分析

```bash
siyuan nlp "文本" --tasks tokenize,keywords,entities
```

> 详细用法见 [references/commands/nlp.md](references/commands/nlp.md)

## Security

- 仅使用本地实例（`http://localhost:6806`）
- 推荐使用 `whitelist` 权限模式
- 删除功能默认禁用（deleteSafeMode: true）
- **配置只读保护**：CLI 不暴露任何配置修改 API
- **Token 安全**：SIYUAN_TOKEN 仅从环境变量或 config.json 读取，技能本身不会修改或写入
- **可选功能**：QDRANT_URL、OLLAMA_BASE_URL 不配置时可使用基础搜索

## Common Pitfalls

**1. 文档 ID 与块 ID 混淆** — `update` 只接受文档 ID，`block-update` 只接受块 ID。混用会返回 400 错误。
- ✅ `siyuan update <docId> "内容"` / `siyuan bu <blockId> "内容"`
- ❌ `siyuan bu <docId> "内容"` / `siyuan update <blockId> "内容"`

**2. 内容格式错误** — 使用 `\n` 表示换行，`\n\n` 表示段落。所有内容在一行会导致思源解析错误。
```bash
# ✅ 正确
siyuan create "标题" "第一段\n\n## 二级标题\n内容"
# ❌ 错误
siyuan create "标题" "第一段## 二级标题 内容"
```

**3. 删除被静默阻止** — 默认 deleteSafeMode=true，删除操作会被拒绝。需告知用户手动修改 config.json 关闭安全模式。

**4. 创建同名文档** — 创建前自动检测重名。使用 `--force` 跳过检测。建议先 `exists` 确认。

**5. 文档内容过长导致命令行截断** — 使用 `--file <path>` 从文件读取内容，避免 shell 参数长度限制。

**6. 搜索无结果** — 未索引的内容搜索可能为空。先运行 `siyuan index` 建索引，或使用 `legacy` 模式。

**7. 路径模式路径不存在** — `--path` 指定的中间目录会自动创建（空文档）。可用 `convert-path --to-id` 验证路径。

**8. 修改部分内容时误用全文更新** — 只想改一个段落时不要 `update` 全文。用 `bg --mode kramdown` 找到目标块 ID，再用 `bu` 更新。

## Verification Checklist

- [ ] Node.js >= 14.0.0，思源笔记 >= 3.6.0 已运行
- [ ] 三个必需环境变量已配置（SIYUAN_BASE_URL, SIYUAN_TOKEN, SIYUAN_DEFAULT_NOTEBOOK）
- [ ] `node siyuan.js notebooks` 能正常列出笔记本
- [ ] 删除保护默认开启——`rm` 命令会提示配置修改
- [ ] `exdocxists --title "测试"` 能正确判断文档是否存在
- [ ] `create` 命令用 `--parent-id` 和 `--path` 均能创建
- [ ] `bg --mode kramdown` 能正确返回块结构
- [ ] `update` 和 `bu` 分别对文档 ID 和块 ID 工作正常

## References

| File | What's in it |
|------|--------------|
| [references/config/setup.md](references/config/setup.md) | 安装步骤、前置条件、AI 工具配置 |
| [references/config/environment.md](references/config/environment.md) | 所有环境变量（必需 + 可选）详细说明 |
| [references/config/advanced.md](references/config/advanced.md) | 高级配置、权限模式、TLS 安全 |
| [references/commands/block-control.md](references/commands/block-control.md) | 块操作命令详解（10 个子命令） |
| [references/commands/create.md](references/commands/create.md) | 文档创建三种模式完整文档 |
| [references/commands/update.md](references/commands/update.md) | 文档更新与块更新完整文档 |
| [references/commands/delete.md](references/commands/delete.md) | 删除操作与删除保护配置 |
| [references/commands/search.md](references/commands/search.md) | 四种搜索模式详细说明 |
| [references/commands/index.md](references/commands/index.md) | 索引管理与批量操作 |
| [references/commands/structure.md](references/commands/structure.md) | 文档结构查看与导航 |
| [references/commands/content.md](references/commands/content.md) | 文档内容读取与导出 |
| [references/commands/info.md](references/commands/info.md) | 文档元数据信息 |
| [references/commands/move.md](references/commands/move.md) | 文档移动与重命名 |
| [references/commands/rename.md](references/commands/rename.md) | 重命名文档详细说明 |
| [references/commands/notebooks.md](references/commands/notebooks.md) | 笔记本管理命令 |
| [references/commands/tags.md](references/commands/tags.md) | 标签与属性管理 |
| [references/commands/nlp.md](references/commands/nlp.md) | NLP 分析功能 |
| [references/commands/icon.md](references/commands/icon.md) | 图标设置与 emoji 编码表 |
| [references/commands/convert.md](references/commands/convert.md) | 路径与 ID 格式转换 |
| [references/commands/check-exists.md](references/commands/check-exists.md) | 文档存在性检查 |
| [references/commands/protect.md](references/commands/protect.md) | 文档保护标记管理 |
| [references/advanced/best-practices.md](references/advanced/best-practices.md) | 内容操作最佳实践（创建/更新/删除） |
| [references/advanced/writing-guide.md](references/advanced/writing-guide.md) | 内容格式规范（链接、嵌入、渲染） |
| [references/advanced/delete-protection.md](references/advanced/delete-protection.md) | 删除保护机制详解 |
| [references/advanced/vector-search.md](references/advanced/vector-search.md) | 向量搜索配置与评分体系 |
| [references/advanced/usage-guide.md](references/advanced/usage-guide.md) | 故障排除与使用技巧 |

## Scripts

| Script | Purpose |
|--------|---------|
| `scripts/validate_skill.py` | Run Hermes-agent-spec checks on SKILL.md (frontmatter, size, sections, refs) |

## Related Skills

- `tavily-search` — 联网搜索增强笔记内容
- `arxiv` — 学术论文搜索，结果可直接写入思源笔记

## v2.0 Changelog

**Restructured for peer-matched format:**
- Added `## When to Use` section with triggers and counter-triggers
- Added `## Common Pitfalls` section (8 common mistakes with fixes)
- Added `## Verification Checklist` section
- Fixed frontmatter: added `author`, `license`, `platforms`, `metadata.hermes.{tags, related_skills}`
- Removed `---` section separators, replaced with proper `##` hierarchy
- Consolidated decision tables into concise command tables
- Moved detailed workflow examples to references (already existed)
- Added `## Scripts` table with validator script
- Added `## References` table referencing all 26 reference files
- Added `## Related Skills` section
- Added `## v2.0 Changelog` section
- Created `scripts/validate_skill.py` for spec compliance checks

**No behavior change:**
- All CLI commands and their behavior unchanged
- All 51 API endpoints still supported
- All reference files unchanged
- Delete protection defaults unchanged
- Environment variables and config format unchanged
