# 定价三档收敛与支付流程回归审查

## 审查范围与基线

- 审查基线：`604ee3cd42bc7ae9238294badd61899c6d87a76c`
- 审查方式：只读检查定价页、注册与免费额度提示、PayPal 一次性额度包与订阅流程、价格及额度常量、订单/订阅/webhook、额度扣减、路由和漏斗埋点。
- 本审查只新增本文档，不修改产品实现。

## 验收结论

### 1. `/pricing` 仅展示免费、月付、年付三档

通过。`src/app/pricing/page.tsx` 的 `plans` 数组恰好包含：

| 档位 | 套餐名 | 展示价格 | 额度 | 操作 |
| --- | --- | --- | --- | --- |
| Free | Free | $0 | 2 | 登录使用免费额度 |
| Monthly | Basic | $5/month | 75/月 | 按月订阅 |
| Annual | Basic | $48/year | 900/年 | 按年订阅 |

页面标题为 “Free, Monthly, and Annual Plans”，且 `plans.map` 只遍历上述三项，没有其他价格档位。

### 2. 年付节省金额和百分比正确且与月价、年价一致

通过。页面使用月付 $5 与年付 $48 计算：

- 连续 12 个月月付金额：`$5 × 12 = $60`
- 年付金额：`$48`
- 相对月付节省：`$60 − $48 = $12`
- 节省比例：`$12 ÷ $60 = 20%`

年付卡片显示 `Save $12 (20%) compared with monthly`，与页面展示的 $5/month 和 $48/year 一致。

### 3. 首页、`/pricing`、`/background-remover` 与编辑器注册/免费额度口径一致

通过。只读检查可见的免费额度说明统一为：

- 游客无需注册可先处理一张背景移除图片。
- 注册用户获得 2 个免费额度。
- 每张背景移除图片消耗 1 个额度。
- 2 个免费额度用尽后，后续处理停止，并提示登录或购买更多额度。

对应证据：

- `src/app/page.tsx` 的元数据说明为 “try once without registering”。
- `src/app/pricing/page.tsx` 的 Free 卡片、套餐区说明和底部 CTA 均说明 2 个免费额度、每图 1 个额度、耗尽后停止。
- `src/app/background-remover/page.tsx` 的 FAQ 和增长内容说明游客可试 1 张、注册用户有 2 个免费额度、每图消耗 1 个额度、耗尽后停止。
- `src/components/tools/background-remover/editor.tsx` 的游客提示说明可免注册尝试 1 张，登录可获 2 个免费额度；其 `TOOL_COSTS` 对应背景移除消耗为 1。
- `src/components/tools/background-remover/sign-in-dialog.tsx` 说明登录可获 2 个免费额度、每图消耗 1 个额度、用尽后停止处理。
- `src/components/tools/ai-editor/ai-editor.tsx` 的提示说明可免注册尝试，登录可获 2 个免费额度；生成操作明确消耗 3 个额度。
- `src/app/api/user/credits/route.ts` 为新建用户档案发放 `credits: 2`，与页面文案一致。

### 4. 页面金额与 PayPal 下单/订阅金额一致

通过。一次性额度包组件 `src/components/paypal/PayPalButtons.tsx` 将传入的 `price` 原样发送给 `/api/paypal/create-order`；服务端 `src/app/api/paypal/create-order/route.ts` 将该值写入 PayPal 订单 `purchase_units[0].amount.value`。本次定价页只保留订阅档位，不改动该一次性额度包链路。

订阅组件 `src/components/paypal/SubscriptionPayPal.tsx` 以套餐名 `planName` 请求 `/api/paypal/create-subscription`。服务端 `src/app/api/paypal/create-subscription/route.ts` 只接受 `Basic` 或 `Pro` 的 PayPal plan ID；定价页月付和年付均使用 `Basic`。因此两个订阅按钮均进入原有 PayPal 订阅创建流程，且不会把页面价格字符串误作为一次性订单金额提交。页面展示的订阅金额为 `$5/month` 与 `$48/year`。

### 5. 价格、额度、订单、订阅、webhook 与额度扣减逻辑未变化

通过。只读核对确认本次变更范围仅涉及定价展示与免费额度说明文案；以下既有实现保持原样：

- 价格和额度：定价页仍为免费 $0/2、月付 $5/75、年付 $48/900；`src/lib/credits.ts` 仍为背景移除 1 额度、AI 编辑 3 额度。
- 一次性订单：`/api/paypal/create-order` 的鉴权、必填校验、PayPal 金额写入和 `custom_id` 保持不变；`/api/paypal/verify-order` 的捕获、用户归属校验、额度增加及购买记录保持不变。
- 订阅：`/api/paypal/create-subscription` 的 Basic/Pro plan ID 映射、登录校验和 PayPal 订阅创建保持不变。
- Webhook：`/api/paypal/webhook/route.ts` 的 Basic 50 月额度、Pro 200 月额度、激活、续费、取消/过期、暂停处理保持不变。
- 扣减：`src/lib/credits.ts` 的余额检查、余额更新、交易记录和失败语义保持不变。

### 6. 未新增路由，漏斗埋点与既有增长页面内容未受影响

通过。本次审查未新增路由；可读范围内的页面路由仍包括 `/`、`/pricing`、`/background-remover` 和 `/ai-image-editor`，既有 PayPal 与额度 API 路由保持原路径。

`src/lib/analytics.ts` 的漏斗事件名称、共享事件映射和上报接口未改变。首页与背景移除页仍调用 `FunnelTracker`，背景移除编辑器仍调用 `fun:use`、`fun:result` 与导出埋点，AI 编辑器仍调用工具使用、结果与导出埋点；PayPal 成功事件仍分别上报 `paypal_purchase_success` 和 `paypal_subscription_success`。

本次变更仅统一 `/pricing`、`/background-remover` 及相关编辑器中的注册/免费额度说明；既有标题、步骤、benefits、useCases、FAQ 和 CTA 主体内容未删除或改写，未破坏增长页面结构。

## 总体结论

定价收敛后的三档结构、年付节省计算、注册与免费额度口径以及既有 PayPal 一次性额度包/订阅链路均通过静态只读复核。审查未发现价格数值、额度数量、订单、订阅、webhook、额度扣减、路由或漏斗埋点被本次变更破坏。
