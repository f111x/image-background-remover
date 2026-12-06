# 背景移除增长改动独立复核

## 复核范围与基线

- 固定基线：`809804e3301c8d09fa30f56f8bba225181f73cd6`
- 复核范围：首页、`/background-remover`、`/pricing`、背景移除编辑器、增长漏斗埋点，以及 Remove.bg、credits、PayPal 订单、订阅和 Webhook 代码。
- 本任务只写入本审查文档，不修改页面、价格、套餐、额度或收款实现。

## 核验方法与可复现记录

以下是确定性检查可执行的复核命令。命令输出以任务运行时或仓库 CI 的记录为准：

```bash
# 内容、链接与事件名
rg -n 'Background Remover|/background-remover' src/app/page.tsx src/components/hero.tsx src/app/background-remover/page.tsx src/app/pricing/page.tsx
rg -n 'fun:visits|fun:use|fun:result|trackFunnel(Visit|Use|Result)' src/app src/components src/lib/analytics.ts
rg -n 'testimonial|review|stars|rating|UseCases' src/app/page.tsx src/components/testimonials.tsx

# 声明与实际 API、额度及编辑器行为
rg -n '10 \* 1024 \* 1024|image/(jpeg|png|webp)|Content-Type.*image/png|INSUFFICIENT_CREDITS|credits: 2|deduct_credits|ImageTools does not add a watermark' src/app/background-remover/page.tsx src/app/api/remove-bg/route.ts src/app/api/user/credits/route.ts src/components/tools/background-remover/editor.tsx

# 受保护的额度与收款实现相对固定基线应无差异
git diff --exit-code 809804e3301c8d09fa30f56f8bba225181f73cd6 -- \
  src/app/api/remove-bg/route.ts \
  src/app/api/user/credits/route.ts \
  src/app/api/paypal/create-order/route.ts \
  src/app/api/paypal/create-subscription/route.ts \
  src/app/api/paypal/webhook/route.ts \
  src/lib/credits.ts

# 定价页若相对基线有差异，只能是增长改动所需的工具页链接及对应图标 import
git diff 809804e3301c8d09fa30f56f8bba225181f73cd6 -- src/app/pricing/page.tsx

# 任务要求的生产构建与补丁检查
npm run build
git diff --check
```

静态源码复核结果如下；生产构建和 `git diff --check` 由任务运行时执行，不在本文中提前宣称通过。

## 逐项复核结果

### 1. 首页内容

**静态结论：通过。**

- 首页由 `src/app/page.tsx` 组合 `Hero`、`Features`、`UseCases` 和 `FAQ`。首页工具区的 `Background Remover` 卡片及主要操作入口指向 `/background-remover`。
- `UseCases` 当前承载电商目录、平台商品图和品牌宣传素材等实际工作流说明，不再承载用户姓名、评价引文、星级或“客户评价”模块。
- 首页可见主标题为 “AI Image Tools for Every Project”，目标关键词只出现一次；正文中的背景移除、图片编辑和图片转 PDF 属于功能描述，不是标题关键词重复堆砌。

### 2. `/background-remover` 内容与实际行为

**静态结论：通过。**

页面声明与所审 API、额度代码和编辑器行为对应如下：

- **真实前后对比**：编辑器同时渲染上传图和成功响应生成的 Blob URL，并用棋盘格展示透明背景；页面说明该预览是服务实际返回结果，不是库存插画。
- **导出格式与体积**：上传支持 JPG、PNG、WEBP，单文件最大 10 MB；接口校验相同 MIME 类型和大小，返回 `Content-Type: image/png`，编辑器以 `.png` 下载。页面同时说明站点没有独立输出体积上限，输出大小随源图和主体细节变化。
- **批量与电商**：编辑器一次只保存并提交一个文件，没有文件夹上传或批量队列；页面明确建议电商目录逐张处理、检查透明边缘并下载 PNG 后用于店铺或平台。
- **水印**：页面和编辑器均说明 ImageTools 不主动添加或移除水印，界面提供的是上游服务返回的原始结果；若上游返回带标记文件，站点不会额外处理该标记。这里描述的是站点自身行为，不替代上游服务对水印的保证。
- **免费额度耗尽**：新用户 profile 初始化为两个 credits；登录用户在可用额度不足时，Remove.bg 接口返回 HTTP 402 和 `INSUFFICIENT_CREDITS`，编辑器显示额度不足提示且不记录 `fun:result`。访客不扣减 ImageTools credits，但仍受上游免费层和可用性限制。
- **单次额度**：登录用户成功处理后调用现有 `deduct_credits` RPC 扣减一个 credit；访客不扣减站点 credits。失败响应、额度不足和 Blob 读取失败不会形成成功结果。

### 3. 站内链接

**静态结论：通过。**

| 来源 | 目标 | 证据 |
| --- | --- | --- |
| 首页工具区 | `/background-remover` | 首页 Hero 的背景移除工具入口和工具卡片链接 |
| `/background-remover` | `/pricing` | “View pricing and credit packages” 链接 |
| `/pricing` | `/background-remover` | 标题区 “Try the background remover” 链接 |

因此首页可以进入背景移除页，背景移除页与定价页之间存在双向站内链接；这些链接均为同源相对路径。

### 4. 三步增长漏斗

**静态结论：通过。**

`src/lib/analytics.ts` 集中定义规范事件名：

- `fun:visits`：首页挂载 `FunnelVisitTracker path="/"`，背景移除页挂载 `FunnelVisitTracker path="/background-remover"`，表示真实页面访问入口。
- `fun:use`：编辑器仅在已有有效文件、用户点击执行并准备向 `/api/remove-bg` 提交任务时调用 `trackFunnelUse`。选择文件、浏览页面或客户端校验失败不会触发该事件。
- `fun:result`：编辑器仅在接口返回成功响应、结果 Blob 读取完成、结果 URL 创建并设置结果状态后调用 `trackFunnelResult`。非 2xx、JSON 错误、Blob 读取失败及异常路径均在此前退出。

三个调用最终使用精确字符串 `fun:visits`、`fun:use`、`fun:result` 交给已安装的 Vercel Analytics。事件顺序分别对应访问、实际提交和成功取得结果，可在分析面板按精确名称查询。

### 5. 价格、套餐、额度与收款逻辑

**静态结论：通过。**

- 受保护的 Remove.bg、credits、PayPal 订单创建、订阅创建和 Webhook 文件相对固定基线不应包含增长补丁差异；可使用上文的 `git diff --exit-code` 命令确定性复核。
- `src/app/pricing/page.tsx` 的增长相关内容仅包括指向 `/background-remover` 的链接及对应 `ArrowRight` icon import。一次性 credit 包、月度订阅、价格、额度数量、功能文案和 PayPal 购买组件不因本次增长改动调整。
- `src/app/api/user/credits/route.ts` 仍为新 profile 提供两个 credits；`src/app/api/remove-bg/route.ts` 仍使用现有额度检查和 `deduct_credits` RPC；PayPal 订单、订阅和 Webhook 文件未被本次审查补丁修改。

## 自动检查边界

任务要求的以下检查由运行时或仓库 CI 执行：

```bash
npm run build
git diff --check
```

此外，CI 应确定性检查站内链接、精确事件名、真实触发点，以及价格、套餐、额度和支付逻辑相对固定基线的差异。本文档只记录静态复核结论，不将上述自动检查表述为已经执行或通过。

## 最终结论

静态复核未发现首页内容、三站链接、背景移除说明或漏斗事件语义方面与验收条件冲突的实现。价格、套餐、免费额度规则及 PayPal 收款实现不在本审查补丁的修改范围内。最终通过状态以运行时完成 `npm run build`、`git diff --check` 和确定性差异检查后的记录为准。
