# 定价收敛与支付流程只读回归审查

## 审查范围与基线

- 审查任务：`task_4255ab0bda294ed2a984`（审查定价收敛与支付流程回归）
- 实现基线：`a900c74d5f2829db7f95d713482882d8d796418e`
- 审查方式：仅静态读取定价、注册提示、PayPal 客户端与服务端路由、额度接口、额度扣减及埋点实现；本审查任务只新增本审查文档，不修改产品实现。
- 本次审查未执行构建、测试、PayPal 沙箱交易或外部计划查询；确定性 `git diff` 与 `package.json` 脚本检查由运行器执行。

## 1. 三档套餐与年付节省计算

`src/app/pricing/page.tsx` 的套餐网格只包含以下三张卡片，未发现 Starter、Pro、一次性小额度包或其他第四张套餐卡片：

| 档位 | 页面价格 | 页面额度 | 购买入口 |
| --- | ---: | ---: | --- |
| Free | `$0` | 创建免费账户后 `2 credits` | `/login` |
| Monthly | `$5/month` | `75 credits/month` | 登录后使用 `SubscriptionPayPal`，传入 `planName="Basic"`、`credits={75}`、`price="5"` |
| Annual | `$50/year` | `750 credits` | 登录后使用 `PayPalCheckout`，传入 `packageName="Basic Annual"`、`price="50"`、`credits={750}` |

年付常量及计算证据：

```text
monthlyPrice = 5
monthlyCredits = 75
annualMonths = 10
annualPrice = monthlyPrice * annualMonths = 5 * 10 = 50
annualCredits = monthlyCredits * annualMonths = 75 * 10 = 750
annualSavings = monthlyPrice * 12 - annualPrice = 5 * 12 - 50 = 10
annualSavingsPercent = round((10 / (5 * 12)) * 100) = round(16.666...) = 17
```

页面同时展示 `Save $10 (17%)` 和 `Save $10 (17%) vs. 12 monthly payments`。该金额与百分比均和页面上的 `$5/month`、`$50/year` 一致：按 12 个月月付应付 `$60`，年付 `$50`，绝对节省 `$10`，比例约 `16.67%`，展示时按页面既有计算四舍五入为 `17%`。

**结论：通过。** `/pricing` 静态结构仅展示 Free、Monthly、Annual 三档；年付节省计算可复核且与页面金额一致。

## 2. 注册与免费额度文案

以下页面和提示均采用同一口径：访客可以先试用；创建免费账户后获得 `2 credits`；免费额度用完后可以购买额度或订阅以继续使用。

| 位置 | 证据 |
| --- | --- |
| 首页 `src/app/page.tsx` | metadata description 明确写明 `create a free account to get 2 credits`。 |
| 定价页 `src/app/pricing/page.tsx` | Free 卡片、功能列表、页面说明和底部 CTA 均写明创建免费账户后获得 `2 credits`，额度用完后购买或订阅。 |
| `/background-remover` `src/app/background-remover/page.tsx` | 页面底部说明与统一口径一致。 |
| 背景移除编辑器 `src/components/tools/background-remover/editor.tsx` | 访客提示明确写明无需注册即可试用、注册后获得 `2 credits`、用完后的购买或订阅行为；登录用户显示当前余额。 |
| 背景移除登录弹窗 `src/components/tools/background-remover/sign-in-dialog.tsx` | 登录说明使用相同的 `2 credits` 数量和用完后的行为。 |
| AI 编辑器 `src/components/tools/ai-editor/ai-editor.tsx` | 访客提示写明无需注册即可试用、注册后获得 `2 credits`、用完后的购买或订阅行为。 |
| AI 图片编辑器落地页 `src/app/ai-image-editor/page.tsx` | 页面底部说明与统一口径一致。 |

服务端免费额度证据：`src/app/api/user/credits/route.ts` 在用户 profile 不存在时写入 `credits: 2`，并返回 `credits: 2`、`oneTimeCredits: 2`。因此页面中的免费额度数量与实际初始化值一致。访客使用工具后若接口返回 `UNAUTHORIZED`，编辑器打开登录提示；额度不足时展示 `INSUFFICIENT_CREDITS` 对应错误。

**结论：通过。** 本次可读范围内，首页、定价页、`/background-remover`、背景移除编辑器及 AI 编辑器的免费额度数量、注册要求说明和额度用完后的表现一致。

## 3. PayPal 一次性额度包链路

`src/components/paypal/PayPalButtons.tsx` 的 `PayPalCheckout` 将页面的 `packageName`、`price`、`credits` 原样提交到 `POST /api/paypal/create-order`。`src/app/api/paypal/create-order/route.ts` 将 `price` 写入 PayPal order 的 USD `purchase_units[0].amount.value`，并将 `packageName`、`credits` 写入订单描述及后续校验流程。

Annual 档的端到端静态对应关系为：

```text
页面：$50/year, 750 credits
  -> PayPalCheckout price="50", credits=750
  -> create-order purchase unit amount USD "50"
  -> verify-order 按提交并随订单流程返回的 credits 增加余额
```

`src/app/api/paypal/verify-order/route.ts` 在 PayPal capture 状态为 `COMPLETED` 后增加 `credits`，并把 PayPal capture 返回的金额写入 `purchases.amount_paid`。一次性年付额度包的页面展示金额与 PayPal order 金额在当前代码中一致。

**结论：通过（静态代码范围）。** Annual 仍走原有 PayPal 一次性 order/capture/verify 链路，没有改为订阅。

## 4. PayPal 月付订阅链路

`src/components/paypal/SubscriptionPayPal.tsx` 调用 `POST /api/paypal/create-subscription`，请求体只传 `planName`。`src/app/api/paypal/create-subscription/route.ts` 将 `Basic` 映射到 `PAYPAL_PLAN_BASIC`（无环境变量时使用仓库内默认 Plan ID），以该 Plan ID 创建 PayPal subscription，并返回 approval URL；按钮随后跳转到 PayPal。

页面展示的月付参数是 `$5/month` 和 `75 credits/month`，组件参数也分别为 `price="5"`、`credits={75}`。需要注意：订阅创建请求不会把 `$5` 作为订单金额提交给 PayPal，实际订阅金额由 PayPal 后台 `Basic` Plan 的价格配置决定。因此：

- **金额结论（有条件）**：只要 `PAYPAL_PLAN_BASIC` 指向价格为 `$5/month` 的现有 PayPal Plan，PayPal 订阅金额就与页面一致；仅凭仓库代码无法读取外部 PayPal Plan 配置或完成沙箱交易，故不能无条件确认外部金额。
- **额度结论（发现问题）**：`src/app/api/paypal/webhook/route.ts` 的 `PLAN_CREDITS` 仍为 Basic `50`、Pro `200`。因此定价页 Monthly 档展示 `75 credits/month`，而 Basic 订阅激活后 webhook 默认写入的 `monthly_credits` 是 `50`。二者不一致。若期望订阅实际发放 75 credits，需要产品/支付配置侧确认；但本审查任务不得修改额度实现或 webhook。

此外，`create-subscription` 的 `PLAN_IDS` 仍保留 Basic 与 Pro 映射，webhook 的 `PLAN_NAMES`/`PLAN_CREDITS` 仍保留 Basic 与 Pro 常量；本次只读审查没有将它们误改或删除。

**结论：订阅跳转链路通过；订阅外部金额为有条件通过；Monthly 页面额度 75 与 Basic webhook 额度 50 不一致，记为待处理发现。**

## 5. 价格、额度、订单、订阅、webhook 与扣减逻辑复核

| 检查项 | 静态证据 | 结论 |
| --- | --- | --- |
| 定价常量 | 月付 `$5`/`75`，年付 `$50`/`750`，免费 `$0`/`2` | 已记录；未由审查任务修改。 |
| 一次性订单 | `create-order` 使用请求中的 `price` 作为 USD order amount | 原链路保留。 |
| 一次性验证与入账 | `verify-order` capture 后增加 `credits`、更新 `total_credits`、记录 `purchases` | 原链路保留。 |
| 订阅创建 | Basic/Pro Plan ID 映射保持存在；订阅创建仅传 `planName` | 原链路保留。 |
| webhook | Basic/Pro 每月额度常量分别为 50/200；激活、续费、取消、暂停处理分支仍存在 | 原链路保留；发现页面 75 与 Basic 50 的差异。 |
| 用户额度 | `src/app/api/user/credits/route.ts` 新用户初始化 2 credits | 原值保留。 |
| 工具扣减 | `src/lib/credits.ts` 中 background remover 为 1 credit、AI editor 为 3 credits；余额不足返回 `INSUFFICIENT_CREDITS`，成功后写 `credit_transactions` | 原扣减和交易记录逻辑保留。 |
| 购买入账 | `verify-order` 使用请求中的 credits 更新余额并记录购买 | 原链路保留。 |

审查任务没有修改以上服务端文件。运行器应通过基线 `git diff` 确认：上述价格、额度常量、订单/订阅/webhook 和额度扣减文件没有因本次只读审查产生产品实现变更；本次审查产生的唯一写入应是本审查文档。

## 6. 路由与埋点回归

- 当前可读的 PayPal 路由仍为 `/api/paypal/create-order`、`/api/paypal/create-subscription`、`/api/paypal/verify-order`、`/api/paypal/webhook`，未在定价收敛中新增支付路由。
- 定价页使用既有 `/login` 和 `/profile` 跳转；Free 档没有创建额外购买路由，Annual 继续使用既有一次性 order 路由，Monthly 继续使用既有 subscription 路由。
- `src/lib/analytics.ts` 的共享漏斗事件仍为 `fun:visits`、`fun:use`、`fun:result`、`fun:export`。
- 背景移除编辑器仍调用 `trackToolUse/trackToolResult/trackToolExport`；AI 编辑器仍调用相同共享漏斗事件。定价收敛未改动这些事件名或调用位置。
- 首页和现有工具落地页仍保留既有 Hero/Features/Testimonials/FAQ、`LandingPage` 内容及原有 CTA；本次审查没有修改增长页面内容。

**结论：通过。** 静态审查未发现新增支付路由、漏斗埋点变更或增长页面内容破坏；最终以运行器的基线 `git diff` 检查作为差异层面的补充证据。

## 7. 验收结论汇总

| 验收项 | 结论 | 复核证据 |
| --- | --- | --- |
| 三档套餐及年付节省计算 | 通过 | Free/Monthly/Annual 三张卡片；`$60 - $50 = $10`，约 `16.67%`，展示 `17%`。 |
| 页面金额与 PayPal 下单/订阅金额一致 | 部分通过 | Annual 一次性 order 明确提交 `$50`；Monthly 的外部 PayPal Plan 必须配置为 `$5/month`，仓库代码无法读取外部计划价格。 |
| 价格、额度、订单/订阅/webhook、扣减逻辑未由审查任务变更 | 通过 | 本审查仅写文档；相关文件未编辑。运行时 diff 应再次确认。 |
| 未新增路由、漏斗与增长页面未受影响 | 通过 | 沿用既有支付路由、共享漏斗事件和页面组件；本审查未编辑实现。 |

## 8. 待关注发现

1. **Monthly 额度口径差异**：定价页及 `SubscriptionPayPal` 参数为 `75 credits/month`，PayPal webhook 对 Basic 订阅写入 `monthly_credits: 50`（Pro 为 200）。这不改变本次审查的只读性质，但上线前应由负责人决定是调整页面额度还是支付/webhook 额度，并同步评估既有订阅用户；不应仅改单侧文案。
2. **PayPal 订阅金额需外部确认**：代码只按 Plan ID 创建订阅，不传递页面 `$5`。需在 PayPal 管理后台确认 `PAYPAL_PLAN_BASIC` 的 recurring price 为 `$5/month`，并确认默认 Plan ID 与环境变量指向一致。
3. **一次性订单金额由客户端参数传入**：现有 `create-order` 接受客户端提交的 `price`/`credits`。这是原支付实现且本任务明确禁止改动，审查仅记录现状，不将其误报为本次定价收敛新增的变化。
