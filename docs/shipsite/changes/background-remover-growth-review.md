# 背景移除增长改动独立复核

## 复核范围与基线

- 任务固定基线：`087a744f4ef3c3b8def882040a4e822f07a4c3e7`
- 商业逻辑保护性差异检查基线：`d0d2feb62f8da88283e92cade41fae031838ff31`
- 复核范围：首页、`/background-remover`、`/pricing`、背景移除编辑器、增长漏斗埋点，以及 PayPal、订阅、额度和定价相关代码。

## 逐项复核结果

### 1. 首页用户可见内容

**结论：通过。**

- `src/components/hero.tsx` 的工具列表包含 `Background Remover`，链接目标为 `/background-remover`；首屏主按钮也直接指向同一路径。
- 首页主操作区已移除用户姓名、评价引文、星级评分或“客户评价”模块。`src/app/page.tsx` 引入的 `UseCases` 来自 `src/components/testimonials.tsx`，当前渲染的是电商目录、平台商品图和品牌宣传素材三个实际工作流用例，不再展示编造的用户评价。
- 首页可见主标题为 “AI Image Tools for Every Project”，目标关键词只出现一次；页面正文虽然自然提及背景移除、图片编辑和图片转 PDF，但标题中不存在重复关键词堆砌。

### 2. `/background-remover` 用户可见说明

**结论：通过。**

`src/app/background-remover/page.tsx` 已说明以下内容：

- **真实前后对比**：原始上传图与处理结果并排显示，棋盘格用于展示透明背景；文案明确说明这是服务返回图片的实际预览，而非库存插画。
- **导出格式与体积**：支持 JPG、PNG、WEBP，单个输入文件最大 10 MB；结果以透明 PNG 下载。页面同时说明站点不另设输出文件大小上限，输出体积随源图和主体细节变化，并提示在平台要求其他格式时于下载后转换。
- **批量与电商用法**：明确当前版本一次处理一张图片，不提供文件夹批量上传或队列；电商目录工作流为逐张处理、检查透明边缘、下载 PNG 后用于店铺或平台。页面还建议大型目录先处理小批量以检查边缘、阴影和平台要求。
- **水印表现**：明确 ImageTools 不会主动添加水印，返回上游服务提供的 PNG；若上游结果本身含标记，本页不会移除该标记。
- **免费额度用完后的表现**：新账户获得两个 ImageTools credits；登录用户无可用额度时，请求会以“额度不足”提示停止并引导购买额度。访客不消耗 ImageTools credits，但仍可能受上游免费层或服务可用性限制。

### 3. 站内链接

**结论：通过。**

| 来源 | 目标 | 证据 |
| --- | --- | --- |
| 首页 | `/background-remover` | `src/components/hero.tsx` 的主 CTA 和工具卡片链接 |
| `/background-remover` | `/pricing` | `src/app/background-remover/page.tsx` 的 “View pricing and credit packages” 链接 |
| `/pricing` | `/background-remover` | `src/app/pricing/page.tsx` 顶部 “Try the background remover” 链接 |

因此，首页可以进入背景移除页，背景移除页与定价页之间存在双向站内链接。

### 4. 三步增长漏斗

**结论：通过。**

`src/lib/analytics.ts` 定义了规范事件名：

- `fun:visits`：页面访问。首页挂载 `FunnelVisitTracker path="/"`，背景移除页挂载 `FunnelVisitTracker path="/background-remover"`，根布局也挂载通用访问跟踪器。
- `fun:use`：实际使用。`src/components/tools/background-remover/editor.tsx` 仅在用户已有有效文件并点击执行、准备向 `/api/remove-bg` 提交任务时调用 `trackFunnelUse`。因此单纯选择文件、浏览页面或校验失败不会记为 `fun:use`；已提交但网络或服务失败仍属于实际使用尝试。
- `fun:result`：成功拿到结果。编辑器只在 `/api/remove-bg` 返回成功响应、成功读取结果 Blob、创建结果 URL 并设置结果状态后调用 `trackFunnelResult`。非 2xx 响应、JSON 错误处理、Blob 读取失败或异常路径均在调用 `fun:result` 之前退出。

失败处理路径不会调用 `trackFunnelResult`，因此不存在把额度不足、上游错误、响应解析失败或 Blob 读取失败计为成功结果的路径。访客的成功尝试同样能形成 `fun:use` 和 `fun:result`，与页面允许访客试用的行为一致。

### 5. 价格、套餐、额度和收款逻辑

**结论：通过。**

相对受保护基线进行范围复核后：

- `src/app/api/paypal/create-order/route.ts`
- `src/app/api/paypal/create-subscription/route.ts`
- `src/app/api/paypal/verify-order/route.ts`
- `src/app/api/paypal/webhook/route.ts`
- `src/lib/credits.ts`
- `src/app/pricing/layout.tsx`
- `src/app/api/user/credits/route.ts`
- `src/app/api/remove-bg/route.ts`

均无本次增长改动。PayPal 订单创建、订单验证、订阅创建、订阅 Webhook、credits 扣减、免费额度、套餐价格和定价布局保持不变。

`src/app/pricing/page.tsx` 的人工差异范围仅包含与新增链接直接相关的两项：引入 `ArrowRight` 图标，以及在定价页标题区增加指向 `/background-remover` 的 “Try the background remover” 链接。一次性 credit 包、月度订阅、价格、额度、功能文案、PayPal 购买组件及订阅组件均未修改。

对应保护性检查为：

```bash
git diff --exit-code d0d2feb62f8da88283e92cade41fae031838ff31 -- src/app/api/paypal src/lib/credits.ts src/app/pricing/layout.tsx
```

定价页人工审阅命令为：

```bash
git diff d0d2feb62f8da88283e92cade41fae031838ff31 -- src/app/pricing/page.tsx
```

差异结论：受保护路径无差异；定价页差异仅为上述新增站内链接及其图标 import。

## 自动检查

最终代码的构建与 TypeScript 检查由任务运行时或仓库 CI 执行：

```bash
npm run build
npx tsc --noEmit
```

本复核文档不将尚未由上述运行时执行的检查表述为已通过；静态复核未发现与本次增长改动相关的构建或类型阻塞项。

## 最终结论

首页内容清理、背景移除页说明、站内互链和三步漏斗语义均符合已确认的增长计划。定价、套餐、额度、PayPal、订阅与收款 API 未被本次改动修改；定价页仅新增背景移除工具链接。
