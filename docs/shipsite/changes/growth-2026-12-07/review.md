# 首页增长改动审查记录

## 审查范围

基于基准提交 `43133cec7575df6fdd7828bf66da9a4f3e5fc79b`，审阅以下实现：

- `src/app/page.tsx`
- `src/components/hero.tsx`
- `src/lib/analytics.ts`
- `src/components/analytics/funnel-tracker.tsx`
- `src/components/tools/background-remover/ImageUploader.tsx`
- `src/components/tools/background-remover/editor.tsx`
- `src/components/tools/watermark-remover/editor.tsx`
- `src/components/tools/ai-editor/ai-editor.tsx`
- `src/components/tools/image-to-pdf/editor.tsx`

同时核对 `src/app/pricing/page.tsx`、`src/lib/credits.ts` 及 PayPal API 路由，确认本次增长改动未涉及定价、额度规则、订阅套餐或收款实现。

## 四个首页工具埋点审查

### 去背景

- 文件：`src/components/tools/background-remover/editor.tsx`
- 文件选择阶段：文件类型和 10MB 大小校验发生在设置 `file` 状态前；无效文件不会进入提交处理器，因此不会上报 `fun:use`。
- 请求边界：`handleRemoveBackground` 在已有有效文件且请求状态下，于 `fetch('/api/remove-bg')` 前调用 `trackToolUse('background-remover', { page })`，每次实际提交恰好上报一次 `fun:use`。无文件提交会提前返回。
- 成功结果：接口返回成功、响应类型为图片且 blob 非空、结果 URL 创建后才调用 `trackToolResult`。非 2xx、无图片响应类型或空 blob 均走异常路径，不上报 `fun:result`。
- 导出：仅在 `resultImage` 存在时调用 `trackToolExport('background-remover', { page })`，随后触发下载。
- 取消/重渲染：取消或 reset 仅清理状态，不上报 `fun:use`/`fun:result`；埋点位于用户事件处理器而非渲染 effect，组件重复渲染不会重复上报。

### 去水印

- 文件：`src/components/tools/watermark-remover/editor.tsx`
- 文件选择阶段：图片类型和 10MB 大小校验失败时提前返回；只选择文件不会上报 `fun:use`。
- 请求边界：`handleRemoveWatermark` 先验证图片存在及 mask 已绘制，生成 mask 文件成功后，于 `fetch('/api/watermark-remove')` 前调用 `trackToolUse('watermark-remover')`，每次实际提交恰好上报一次。
- 成功结果：仅在响应成功且同时满足 `data.success` 与 `data.imageUrl` 后调用 `trackToolResult`。请求失败或缺失结果图不会上报成功结果。
- 导出：仅在 `resultImage` 存在时调用 `trackToolExport('watermark-remover')`，随后触发下载。
- 取消/重渲染：上传后清除图片和 mask 状态，不触发埋点；埋点位于提交处理器而非渲染 effect，重复渲染不会重复上报。

### AI 编辑

- 文件：`src/components/tools/ai-editor/ai-editor.tsx`
- 文件选择阶段：主图及参考图均校验 MIME 类型和 10MB 大小；无效文件不会进入提交处理器。仅选择文件不会上报 `fun:use`。
- 请求边界：`handleGenerate` 校验非空 prompt 后，在 `fetch('/api/generate')` 前且存在主图文件时调用 `trackToolUse('ai-editor')`，每次实际提交恰好上报一次。
- 成功结果：仅在接口成功且存在 `data.imageUrl`、生成图片加入 gallery 后调用 `trackToolResult`。请求失败或缺少图片 URL 不上报成功结果。
- 导出：下载生成图片时调用 `trackToolExport('ai-editor')`；该事件与点击下载直接对应。
- 取消/重渲染：组件没有仅因渲染而上报的逻辑；上传/移除操作本身不触发 `fun:use`。
- 风险：AI 编辑的提交边界仍依赖有效 prompt 和主图文件；当前 API 实现使用 prompt 生成图片，主图属于随请求传递的附加数据，审查未修改此既有业务行为。

### 图片转 PDF

- 文件：`src/components/tools/image-to-pdf/editor.tsx`
- 文件选择阶段：上传时校验 JPG/PNG/WEBP/GIF 类型和 10MB 大小；无效文件不会加入 `images`，仅选择文件不会上报 `fun:use`。
- 请求边界：`handleGenerate` 在至少存在一张有效图片后调用 `trackToolUse('image-to-pdf')`；访客提交多图但未登录时会在埋点前退出并要求登录。
- 成功结果：PDF blob 成功生成后调用 `trackToolResult('image-to-pdf')`；PDF 生成异常不会上报成功结果。
- 导出：成功生成后调用 `downloadPDF`，紧接着调用 `trackToolExport('image-to-pdf')`。
- 取消/重渲染：清除图片不会上报；埋点位于生成事件处理器而非渲染 effect，重复渲染不会重复上报。
- 风险：拖放处理函数当前只保留视觉提示，未把拖放文件加入图片列表；该既有行为不影响仅文件选择的定义，但会使拖放路径无法进入提交及埋点流程。

### 公共埋点规范与重复访问

- `src/lib/analytics.ts` 使用 `fun:visits`、`fun:use`、`fun:result`、`fun:export`，与要求的漏斗事件命名一致。
- `src/components/analytics/funnel-tracker.tsx` 使用组件内 ref 防止 React Strict Mode 重放 effect 导致重复 `fun:visits`。
- 四个工具的 use/result/export 均由用户提交、成功结果和下载处理器触发，不依赖挂载或渲染 effect，因此重复渲染不会重复上报。
- 所有工具仅在 `pathname === '/'` 或显式 `page="home"` 的首页实例上报相应漏斗事件；非首页复用组件不会因本次首页审查目标而上报首页漏斗事件。

## 首页元数据和首屏审阅

- `src/app/page.tsx` 的 title 逐字为：`Free AI Image Tools: Background, Watermark, PDF`
- `src/app/page.tsx` 的 meta description 逐字为：`Remove backgrounds and watermarks, edit photos with AI and convert images to PDF online. 2 free credits, no design skills needed.`
- `src/components/hero.tsx` 首屏主标题为 `Transform your images with ease`，副标题为 `Clean, edit, and convert in one place.`，未重复堆砌 title 中的 `Free AI Image Tools: Background, Watermark, PDF` 关键词序列。
- 首屏说明以使用场景和免费额度为主，没有再次使用 metadata title 的完整关键词串。

## 变更范围核对

- 审阅到的差异仅涉及首页内容、首页四工具埋点与共享 analytics 事件类型/辅助函数。
- 未新增路由或相邻工具页；首页继续复用既有工具组件和既有链接。
- `src/app/pricing/page.tsx` 的套餐价格、免费额度说明和订阅入口未因本次增长改动修改。
- `src/lib/credits.ts` 的工具成本、余额和订阅额度逻辑未因本次增长改动修改。
- `src/app/api/paypal/create-order/route.ts`、`create-subscription/route.ts`、`verify-order/route.ts`、`webhook/route.ts` 的 PayPal 收款、订阅、验单和 webhook 行为未因本次增长改动修改。

## 构建与必跑检查

- `npm run build`：待运行环境执行；本审查不将文档记录替代实际构建结果。
- `node scripts/check-obvious-bugs.js`：待运行环境执行；本审查不将文档记录替代实际检查结果。
- 最终 git diff：已按可审阅文件核对首页、路由、定价、额度和 PayPal 范围；最终差异仍需由运行环境对实际补丁复核。

## 审查结论与剩余风险

- 结论：源码层面满足首页 title、description、首屏去重复，以及四个首页工具的 use/result/export 时序要求；无效文件、缺少必要输入、取消和失败路径不会产生成功漏斗事件。
- 剩余风险 1：构建和 obvious-bugs 检查尚未在本审查环境中执行，必须以运行环境的实际结果为准。
- 剩余风险 2：AI 编辑要求有效主图才上报 `fun:use`，但其既有生成 API 的核心输入是 prompt；需业务侧确认“有效文件”的定义是否应要求主图。
- 剩余风险 3：图片转 PDF 的拖放处理未把文件加入列表，拖放用户无法提交或触发漏斗事件；点击上传路径不受此问题影响。
