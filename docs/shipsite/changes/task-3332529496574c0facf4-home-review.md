# 首页 metadata、首屏与四工具埋点人工审查证据

- 任务：`task_3332529496574c0facf4`
- 审查基准：`d086818f48fdf3327951016febcfcf4f941403a2`
- 审查方式：只读静态代码审查
- 审查范围：`src/app/page.tsx`、`src/components/hero.tsx`、`src/lib/analytics.ts`、四个首页工具相关编辑器，以及 PayPal/credits 边界文件

## 审查结论

**结论：部分符合，最终验收不能判定为全部通过。**

已确认首页 title、description 与首屏文案符合本次变更目标；四个工具的埋点名称均复用 `src/lib/analytics.ts` 中的 `fun:use`、`fun:result`、`fun:export` 规范，并且发送点位于点击处理函数或成功状态转换附近，没有位于组件 render、挂载 effect 或无条件 effect 中。

但静态审查发现两项与验收条件不一致：

1. 四个工具均在接口调用前发送 `fun:use`，因此接口请求失败时已经计入 `fun:use`，不满足“失败路径不触发 fun:use”。失败路径确实不会发送成功的 `fun:result`。
2. AI 编辑器仅在存在 `mainImageFile` 时发送 `fun:use`；其实现允许只上传参考图或仅提交提示词后调用接口，因此存在有效文件提交但未发送 `fun:use` 的路径。

此外，静态代码无法证明快速重复点击在禁用状态重新渲染前绝不会调用处理函数；本次未执行浏览器交互测试，因此不宣称“恰好一次”已获得运行时证明。

## 首页 metadata 与首屏检查

| 检查项 | 预期 | 静态代码事实 | 结论 |
| --- | --- | --- | --- |
| `/` title | `Free AI Image Tools: Background, Watermark, PDF` | `src/app/page.tsx` 使用 `metadata.title.absolute`，值完全一致 | 通过 |
| `/` description | `Remove backgrounds and watermarks, edit photos with AI and convert images to PDF online. 2 free credits, no design skills needed.` | `src/app/page.tsx` 的 `metadata.description` 完全一致 | 通过 |
| 首屏不再重复堆砌同一关键词 | 首屏标题和说明不重复堆叠 metadata 关键词 | `src/components/hero.tsx` 的主标题为 `Create Better Images in Seconds`，说明为简洁功能描述；未再次重复完整 metadata 标题或 description | 通过 |

## 埋点命名与发送位置

`src/lib/analytics.ts` 的 `FunEventName` 明确包含 `fun:visits`、`fun:use`、`fun:result`、`fun:export`，且 `trackToolUse`、`trackToolResult`、`trackToolExport` 分别调用 `trackFunEvent` 发送上述事件。因此可在分析面板按 `fun:use`、`fun:result`、`fun:export` 名称检索。

静态检查没有发现这些工具在 render、组件挂载 effect 或无条件 effect 中发送漏斗事件：

- `fun:use` 位于用户点击处理/生成处理函数中，并经过相应输入校验后、接口或生成调用前发送。
- `fun:result` 位于成功响应且结果对象已取得/写入状态之后发送。
- `fun:export` 位于用户点击下载/导出处理函数中；图片转 PDF 的导出由成功生成后的同一次“Generate PDF”用户动作触发。
- 所有发送均额外受 `usePathname() === '/'` 控制，首页以外的同组件路由不会发送这组首页漏斗事件。

## 事件时序矩阵

下表中的“失败”表示用户已通过本地输入校验并进入处理函数，但后续接口或生成操作失败。

| 工具 / 实现 | 仅选择文件 | 无效文件或缺少必要输入 | 取消/重置 | 正常有效提交 | 提交后失败 | 重复渲染 | 成功结果 | 用户导出 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 去背景：`background-remover/editor.tsx` | 不发送 | 类型、大小不符或无文件时不发送 | reset 不发送 | 发送一次 `fun:use` | 已发送 `fun:use`；不发送 `fun:result` | 不发送 | 成功取得 blob 后发送 `fun:result` | 下载点击发送 `fun:export` |
| 去背景：`background-remover/ImageUploader.tsx` | 不发送 | 类型、大小不符时不发送 | Cancel/reset 不发送 | 发送一次 `fun:use` | 已发送 `fun:use`；不发送 `fun:result` | 不发送 | 成功取得 blob 后发送 `fun:result` | 下载点击发送 `fun:export` |
| 去水印：`watermark-remover/editor.tsx` | 不发送 | 文件类型/大小不符、无文件或无蒙版时不发送 | reset 不发送 | 发送一次 `fun:use` | 已发送 `fun:use`；不发送 `fun:result` | 不发送 | `data.success` 且存在 `imageUrl` 后发送 `fun:result` | 下载点击发送 `fun:export` |
| AI 编辑：`ai-editor/ai-editor.tsx` | 仅上传文件不发送 | 无提示词、主图类型/大小不符时不发送 | 移除主图本身不发送 | 只有存在 `mainImageFile` 时发送 `fun:use`；仅有参考图时存在漏报路径 | 已发送 `fun:use`；无 `imageUrl` 或请求失败时不发送 `fun:result` | 不发送 | 响应成功且存在 `imageUrl`、结果加入 gallery 后发送 `fun:result` | 下载点击发送 `fun:export` |
| 图片转 PDF：`image-to-pdf/editor.tsx` | 不发送 | 文件均无效或无图片时不发送 | 清空图片不发送 | 发送一次 `fun:use` | 已发送 `fun:use`；不发送 `fun:result` | 不发送 | PDF blob 生成成功后发送 `fun:result` | 成功生成后调用下载并发送 `fun:export` |

## 失败路径专项结论

### 符合项

- 仅选择文件而不提交处理：四个工具均不发送 `fun:use`。
- 无效文件：本地类型、大小或必要输入校验失败时均不发送 `fun:use`。
- 取消文件选择或重置工具状态：不发送 `fun:use`、`fun:result` 或 `fun:export`。
- 重复渲染：漏斗发送点均不依赖 render 或挂载 effect，单纯重复渲染不会发送事件。
- 请求或生成失败：不会进入成功 `fun:result` 分支，因此失败不会计为成功结果。

### 不符合项

- `fun:use` 当前表示“已通过本地校验并开始尝试调用接口”，而不是“本次调用最终成功”。因此所有已经进入接口调用的失败路径仍会留下 `fun:use`。这与本次验收明确要求的“失败路径不触发 fun:use”冲突。
- AI 编辑器的 `fun:use` 额外依赖 `mainImageFile`，但请求体允许参考图和提示词在主图缺失时继续提交；有效参考图提交可能不产生 `fun:use`。
- 没有执行浏览器自动化或人工交互测试，快速双击、React 状态更新时序和真实分析面板落点均未获得运行时证据。

## 路由、价格、额度与 PayPal 边界

- 本次审查涉及的实现表面是首页 metadata、首屏组件、分析辅助函数和四个工具组件；所提供仓库快照中未发现因本任务新增的 `app` 页面路由。首页仍由 `src/app/page.tsx` 提供，未创建指向新工具页面的页面。
- 已阅读 `src/lib/credits.ts` 以及四个 PayPal API route：`create-order`、`create-subscription`、`verify-order`、`webhook`。这些文件中的额度、套餐、价格、订单创建、订阅和 webhook 实现未被本审查任务修改。
- 本任务自身只新增本审查证据文档，不修改价格、套餐、免费额度规则或 PayPal 收款代码。
- 最终的无新增路由及 PayPal/credits/价格套餐文件“零改动”结论仍应由仓库 CI 对基准提交与变更文件清单执行确定性 diff 检查；本文不把静态阅读结果冒充 git diff 检查结果。

## 已执行的检查

- 已执行：逐文件静态阅读首页 metadata、首屏文案、漏斗事件类型/辅助函数和四个工具处理函数。
- 已执行：人工建立有效提交、无效输入、取消、失败、重复渲染、成功结果和导出时序矩阵。
- 已执行：静态核对 `fun:use`、`fun:result`、`fun:export` 发送点不在 render、组件挂载 effect 或无条件 effect 中。
- 已执行：人工阅读 PayPal 与 credits 边界文件，未在本审查补丁中修改它们。

## 构建与浏览器验证状态

- 构建命令：`npm run build`。
- 本审查代理会话没有执行该命令，也没有可用的 exit code、stdout 或 stderr；因此本文不虚构构建成功或失败结果。任务编排要求由确定性 runtime 或仓库 CI 在补丁应用后执行该命令，其实际运行记录为构建结果的权威来源。
- 未执行浏览器预览、浏览器自动化、人工交互测试或分析面板查询。
- 未执行也未声称执行提交、推送、PR、合并、部署或发布。
