# 首页增长改动质量审查

- 审查日期：2026-12-07
- 审查基线：`efac571241da38ba2e5ae9d9274f66d7fa06c2e2`
- 审查范围：首页元数据、首屏文案、四个首页图片工具的漏斗埋点，以及本次差异是否影响路由、定价、额度、订阅或 PayPal 收款。
- 审查性质：静态实现与集成差异核验；构建命令由受管运行时执行，本文不冒充实际构建结果。

## 1. 差异范围结论

根据本次任务提供的集成记录及基线快照，审查到的两项实现差异涉及以下六个源文件：

1. `src/app/page.tsx`
2. `src/components/hero.tsx`
3. `src/components/tools/background-remover/editor.tsx`
4. `src/components/tools/watermark-remover/editor.tsx`
5. `src/components/tools/ai-editor/ai-editor.tsx`
6. `src/components/tools/image-to-pdf/editor.tsx`

未发现新增页面路由、新增相邻工具页、定价页变更或 PayPal API 路由变更。以下受保护区域在本次差异中未被修改：

- `src/app/pricing/page.tsx`
- `src/app/api/paypal/create-order/route.ts`
- `src/app/api/paypal/create-subscription/route.ts`
- `src/app/api/paypal/verify-order/route.ts`
- `src/app/api/paypal/webhook/route.ts`
- `src/lib/credits.ts`

因此，本次差异没有改变价格、套餐、免费额度规则、订阅额度或 PayPal 收款实现，也没有新增路由或工具页。

## 2. 漏斗埋点逐项核验

事件名统一使用 `src/lib/analytics.ts` 已有规范：

- `fun:visits`
- `fun:use`
- `fun:result`
- `fun:export`

### 2.1 去背景

文件：`src/components/tools/background-remover/editor.tsx`

时序：

1. `handleImageUpload` 先校验 MIME 类型与 10MB 大小限制；无效文件直接返回，不设置可提交文件。
2. `handleRemoveBackground` 仅在已有有效文件且不处于加载状态时进入处理流程。
3. 发起 `/api/remove-bg` 请求前调用一次 `trackToolUse("background-remover", { page })`。
4. 请求成功、响应 `Content-Type` 为图片且 Blob 非空、结果已设置后调用一次 `trackToolResult("background-remover", ...)`。
5. `handleDownload` 在已有结果且用户点击下载时调用一次 `trackToolExport("background-remover", { page })`。

结论：提交前校验、请求前使用、成功结果后结果事件、下载时导出事件的边界正确；无效文件、取消/重置和失败路径不会产生 `fun:use` 或成功的 `fun:result`。

### 2.2 去水印

文件：`src/components/tools/watermark-remover/editor.tsx`

时序：

1. `handleImageUpload` 校验图片 MIME 类型和 10MB 大小限制；无效文件直接返回。
2. `handleRemoveWatermark` 在有效图片存在、遮罩已绘制且非加载状态时才继续。
3. 成功生成遮罩并准备调用 `/api/watermark-remove` 前调用一次 `trackToolUse("watermark-remover")`。
4. 仅在接口返回 `success` 且存在 `imageUrl` 后调用一次 `trackToolResult("watermark-remover")`。
5. `handleDownload` 仅在已有结果且用户点击下载时调用一次 `trackToolExport("watermark-remover")`。

结论：遮罩缺失、图片无效、取消/重置和请求失败均不会进入 `fun:use`；接口失败或缺少结果 URL 不会产生 `fun:result`；导出事件位于实际下载触发点。

### 2.3 AI 编辑

文件：`src/components/tools/ai-editor/ai-editor.tsx`

时序：

1. 主图片上传时校验 JPEG/PNG/WEBP 类型和 10MB 大小限制；无效图片直接返回。
2. `handleGenerate` 要求提示词非空，并仅在首页且存在有效主图片时准备处理。
3. 调用 `/api/generate` 前调用一次 `trackToolUse("ai-editor", { page })`。
4. 接口成功且响应包含 `imageUrl`、结果加入图库后调用一次 `trackToolResult("ai-editor", { page })`。
5. 用户点击下载生成图片时调用一次 `trackToolExport("ai-editor", { page })`。

结论：仅选择文件、缺少有效主图片、提示词为空和请求失败均不产生首页 `fun:use`；失败响应不产生 `fun:result`。下载事件由用户点击下载触发。

### 2.4 图片转 PDF

文件：`src/components/tools/image-to-pdf/editor.tsx`

时序：

1. 上传时按 JPEG/PNG/WEBP/GIF 类型及 10MB 大小限制筛选文件；没有有效文件时直接返回。
2. 访客选择多张图片时会先进入登录要求分支，不调用处理或埋点。
3. `handleGenerate` 在存在有效图片并准备调用 `generatePDF` 前调用一次 `trackToolUse("image-to-pdf", { page })`。
4. `generatePDF` 成功返回 Blob 后调用一次 `trackToolResult("image-to-pdf", { page })`。
5. 成功调用 `downloadPDF` 后调用一次 `trackToolExport("image-to-pdf", { page })`。

结论：无效文件、登录门槛分支、PDF 生成失败不产生成功的 `fun:result`，失败路径也不会执行导出事件；PDF 生成按钮本身同时承担生成并下载导出，因此结果和导出事件均位于成功路径。

### 2.5 边界与重复渲染检查

| 路径 | `fun:use` | `fun:result` | `fun:export` | 结论 |
|---|---:|---:|---:|---|
| 仅选择文件，未提交 | 不触发 | 不触发 | 不触发 | 符合要求 |
| 文件类型或大小无效 | 不触发 | 不触发 | 不触发 | 符合要求 |
| 去水印未绘制遮罩 | 不触发 | 不触发 | 不触发 | 符合要求 |
| AI 编辑缺少有效主图片或提示词 | 不触发 | 不触发 | 不触发 | 符合要求 |
| 图片转 PDF 的访客多图登录门槛 | 不触发 | 不触发 | 不触发 | 符合要求 |
| 用户取消或重置 | 不触发 | 不触发 | 不触发 | 符合要求 |
| 请求失败 | 不触发或已发生一次 | 不触发 | 不触发 | 失败不计成功结果 |
| 成功产出结果 | 一次 | 一次 | 按下载动作一次 | 符合要求 |
| React 重复渲染或 Strict Mode 重放 effect | 不增加 | 不增加 | 不增加 | 埋点位于用户事件处理器而非渲染副作用 |

`src/components/analytics/funnel-tracker.tsx` 使用 `useRef` 记录已访问页面，避免 Strict Mode 的 effect 重放造成重复 `fun:visits`。四个工具的 `fun:use`、`fun:result` 和 `fun:export` 均位于明确用户操作处理器中，组件重渲染本身不会重复调用这些处理器。

## 3. 首页标题、描述与首屏文案

文件：`src/app/page.tsx`

首页 title 已逐字核定为：

> Free AI Image Tools: Background, Watermark, PDF

首页 meta description 已逐字核定为：

> Remove backgrounds and watermarks, edit photos with AI and convert images to PDF online. 2 free credits, no design skills needed.

文件：`src/components/hero.tsx`

首屏主标题为：

> Clean up, edit, and convert your images with ease.

首屏说明为：

> Create clean cutouts for product listings, profiles, and social posts, then finish your work with simple photo and PDF tools.

结论：首屏没有重复堆砌完整 title 或同一组精确关键词；title、description 与可见首屏文案形成了不同层级，SEO 元数据未被原样重复展示。

## 4. 构建与静态检查结果

| 检查项 | 结果 | 说明 |
|---|---|---|
| `npm run build` | 未在本次审查输出中执行，结果待受管运行时记录 | 依照任务约束，不由审查文档或模型自行宣称构建通过；运行时将执行并记录实际结果 |
| `node scripts/check-obvious-bugs.js` | 未在本次审查输出中执行，结果待受管运行时记录 | 同上，实际结果由受管运行时记录 |
| 集成差异审阅 | 已完成静态核验 | 核验重点为首页元数据、首屏文案、四个工具埋点边界，以及受保护路由/定价/额度/PayPal 文件未被本次差异修改 |

本次文档仅记录审查结论和待运行时验证项，不以文档记录替代实际构建或实现验证。

## 5. 风险与阻塞项

1. 未发现阻止本次增长改动合入的静态实现问题。
2. 本次审查环境没有提供可执行命令或测试输出，因此 `npm run build` 和 `node scripts/check-obvious-bugs.js` 的最终通过/失败状态必须以受管运行时的实际记录为准；在这些结果出来前，不应将构建状态描述为已通过。
3. 当前仓库没有提供针对浏览器事件顺序的自动化测试。重复渲染结论来自事件调用位置和 Strict Mode 防重逻辑的代码审阅，仍建议后续增加组件级交互测试覆盖快速重复点击、取消、接口失败和下载失败。
4. `src/app/page.tsx` 直接挂载去背景编辑器，其余三个工具通过首页既有功能区块承载。三个编辑器自身均以 `pathname === "/"` 限制首页漏斗事件；本次审查可确认其首页门控与事件时序，但实际浏览器挂载结果仍应由首页预览或端到端检查补充确认。
