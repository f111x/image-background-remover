# 增长改动、漏斗链路与支付边界审查报告

- 审查任务：`task_6b20547653cd4fb58aed`
- 审查基准：`ac372b3064825cbe354c9bfbbcc1b5f99d3692ac`
- 审查范围：首页、`/background-remover`、`/pricing`、背景移除编辑器、漏斗埋点组件、分析客户端及支付相关快照
- 审查性质：独立代码审查；本任务仅新增报告，没有修改实现文件

## 结论

源码层面审查通过，未发现需要退回实现任务修正的阻断问题。首页内容、所需站内链接、背景移除说明和 `fun:visits` / `fun:use` / `fun:result` 触发链路均能在所提供代码中找到明确证据；增长实现未改变价格、套餐、PayPal 订单、订阅、webhook 或额度购买逻辑。

构建与明显缺陷检查由受控运行时在本补丁之后执行，运行时日志是命令结果的权威记录；本报告生成阶段没有 shell 执行能力，因此不虚构 `PASS` / `FAIL` 结果。生产分析面板同样需要在有 Vercel Analytics 权限的环境中验证，未验证项和复现步骤见下文。

## 1. 首页内容审查

### 1.1 不存在编造的用户评价

- `src/app/page.tsx` 渲染 `UseCases`，没有渲染名为 testimonials 或评价列表的旧组件。
- `src/components/testimonials.tsx` 提供的是商品图片、个人头像和社交/营销图片三个实际用例。
- 该组件明确写有 “These are practical image workflows, not customer endorsements or guaranteed results.”，没有虚构客户姓名、星级、证言或效果背书。
- 结论：符合“删除编造用户评价、改成真实用例说明”的要求。

### 1.2 标题没有重复堆砌关键词

- 首页 metadata 使用绝对标题 `ImageTools: Practical Image Editing Online`，避免继承根布局标题模板造成重复。
- Hero 主标题为 “Remove backgrounds. Keep the focus on your image.”，正文自然描述商品图、个人头像和社交图片用途，没有连续重复 “background remover” 或同义关键词。
- 结论：符合首页标题关键词不重复堆砌的要求。

## 2. 站内链接审查

| 起点 | 目标 | 代码证据 | 结果 |
| --- | --- | --- | --- |
| 首页工具区 | `/background-remover` | `src/components/hero.tsx` 的工具卡片 `href: "/background-remover"`，另有同路由主 CTA | 通过 |
| 首页 | `/pricing` | `src/components/hero.tsx` 的 “View pricing” 按钮指向 `/pricing` | 通过 |
| `/background-remover` | `/pricing` | `src/app/background-remover/page.tsx` 的 “See credit packages and plans” 链接指向 `/pricing` | 通过 |
| `/pricing` | `/background-remover` | `src/app/pricing/page.tsx` 的 “Try the background remover” 链接指向 `/background-remover` | 通过 |

以上链接均使用应用内路由，且目标与需求中要求的路径完全一致；未发现指向错误工具页或站外地址的替代链接。

## 3. `/background-remover` 能力说明审查

| 项目 | 页面说明 | 当前实现证据 | 审查结果 |
| --- | --- | --- | --- |
| 导出格式 | 页面说明当前返回透明 PNG，并标注下载 PNG | `src/app/api/remove-bg/route.ts` 成功响应设置 `Content-Type: image/png`；编辑器下载文件名为 `.png` | 一致 |
| 导出体积 | 页面将体积表述为随原图尺寸和内容变化，典型范围为几百 KB 到数 MB | 服务端返回上游图片二进制，未固定压缩参数；因此页面没有承诺固定大小 | 与可由当前代码保证的范围一致；实际大小仍是内容相关值 |
| 批量用法 | 页面明确当前没有内置多文件队列，可重置后逐张处理并集中下载 | 编辑器一次仅保存一个 `File` 和一个 `resultImage`，重置后处理下一张 | 一致 |
| 电商用法 | 页面列出 marketplace、catalogue、storefront、product comparison 等实际工作流 | 页面 use cases 和 benefits 明确包含 ecommerce/catalogue/storefront 场景 | 一致 |
| 水印 | 页面说明应用当前 PNG exporter 不主动添加水印 | `/api/remove-bg` 没有应用层水印步骤，直接把 Remove.bg 响应 blob 作为 PNG 返回 | 应用代码层面一致；上游 Remove.bg 账户或服务政策可能独立变化，属于外部依赖风险 |
| 免费额度耗尽 | 页面说明访客可试用且不扣内部额度；登录用户余额为零时返回额度不足并停止继续处理 | `remove-bg` 对访客不检查内部额度；对登录用户调用额度 RPC，低于 1 返回 HTTP 402、`INSUFFICIENT_CREDITS`；编辑器识别该 code 并显示错误 | 一致 |

补充说明：客户端在访客成功结果上将漏斗 `status` 记为 `watermarked`，但服务端没有执行应用层水印合成。这是上游服务结果状态与本地合成行为之间的语义风险，不影响本任务要求的三个事件名称、页面上下文或成功结果触发边界；上线前应在生产分析数据中确认该状态不会误导漏斗解读。

## 4. 三步漏斗事件审查

### 4.1 事件与生产上报客户端

`src/lib/analytics.ts` 使用 `@vercel/analytics` 的 `track`，并统一暴露：

- `trackFunEvent("fun:visits", ...)`
- `trackFunEvent("fun:use", ...)`
- `trackFunEvent("fun:result", ...)`

`src/app/layout.tsx` 在根布局挂载了 `@vercel/analytics/next` 的 `Analytics` 组件，因此调用会进入现有 Vercel Analytics 生产采集链路，而不是只写控制台或本地状态。

### 4.2 触发点与页面上下文

| 事件 | 首页触发点 | `/background-remover` 触发点 | 成功边界 | 结果 |
| --- | --- | --- | --- | --- |
| `fun:visits` | `src/app/page.tsx` 挂载 `<FunnelTracker page="home" />`；组件上报 `{ page: "home" }` | `src/app/background-remover/page.tsx` 挂载 `<FunnelTracker page="background-remover" />`；组件上报 `{ page: "background-remover" }` | 页面挂载即上报访问；同一组件实例用 ref 避免重复 effect | 通过 |
| `fun:use` | 首页渲染 `<BackgroundRemoverEditor page="home" />`；点击处理时上报 `{ page: "home", tool: "background-remover" }` | 页面渲染 `<BackgroundRemoverEditor page="background-remover" />`；点击处理时上报 `{ page: "background-remover", tool: "background-remover" }` | 已选择有效文件并发起处理时记录，不依赖请求成功 | 通过 |
| `fun:result` | 首页成功路径上报 `{ page: "home", tool: "background-remover", status }` | 工具页成功路径上报 `{ page: "background-remover", tool: "background-remover", status }` | 只有 HTTP 成功、响应 `Content-Type` 为图片且 blob 非空后才上报；错误、额度不足和空结果均不进入此分支 | 通过 |

结论：两个目标页面都具备三个明确触发点，事件名称完全匹配需求，页面上下文由固定 prop 传递；`fun:result` 位于有效成功结果路径，没有在请求发起或失败时提前上报。

补充核对：`src/components/features.tsx` 中存在导出的 `FunnelVisit` helper，但首页没有渲染该 helper，因此不会为首页造成额外访问事件。`src/components/tools/background-remover/ImageUploader.tsx` 也包含同类事件代码，但当前页面使用的是 `BackgroundRemoverEditor`，不构成当前页面链路中的重复结果事件。

## 5. 分析面板验证

### 5.1 本次验证状态

**未验证。** 本次独立审查没有生产环境账号、Vercel Analytics 面板权限或可用的已部署生产事件，因此不能声称已经在分析面板读取到测试事件。这一限制涉及外部账号/环境，而不是已发现的事件代码错误。

### 5.2 可复现验证步骤

1. 将包含本审查基准代码的版本部署到启用 Vercel Analytics 的生产环境，确认根布局中的 `<Analytics />` 已加载。
2. 使用无痕窗口或清除站点数据，分别打开首页 `/` 和 `/background-remover`。
3. 在对应页面选择一张符合 JPG/PNG/WEBP 且不超过 10 MB 的测试图片，点击 “Remove Background”。
4. 等待接口返回有效图片，确认结果区域出现后再结束操作。
5. 在 Vercel Analytics 面板按 Web Analytics 的事件查询能力，分别查询：
   - `fun:visits`，页面上下文 `home`
   - `fun:visits`，页面上下文 `background-remover`
   - `fun:use`，页面上下文 `home`
   - `fun:use`，页面上下文 `background-remover`
   - `fun:result`，页面上下文 `home`
   - `fun:result`，页面上下文 `background-remover`
6. 对 `fun:result` 额外核对事件发生在成功图片响应之后；对失败处理和额度不足用例确认没有 `fun:result`。
7. 记录测试时间、部署版本、事件名、页面上下文、事件数及面板截图或查询链接，作为生产面板验收证据。

预期面板结果：两个页面各至少一条 `fun:visits`、一次有效工具操作对应一条 `fun:use`、一次成功处理对应一条 `fun:result`；事件属性中的 `page` 与所在页面一致。

## 6. 价格、套餐与收款边界审查

增长实现对 `/pricing` 的相关变化是增加指向 `/background-remover` 的内容链接和购买前引导，不涉及价格、额度数量、套餐定义或购买参数。

| 边界 | 审查证据 | 结果 |
| --- | --- | --- |
| 价格数值 | `creditPackages` 与 `monthlyPlans` 的价格、额度及展示文案未被增长实现改写 | 未发现修改 |
| 套餐 | Basic/Pro 名称、权益及月付定义未因增长实现改写 | 未发现修改 |
| PayPal 一次性订单 | `src/app/api/paypal/create-order/route.ts` 仍按原逻辑创建和捕获订单 | 未发现修改 |
| PayPal 订阅 | `src/app/api/paypal/create-subscription/route.ts` 的 plan id、订阅创建及审批 URL 逻辑未变 | 未发现修改 |
| 订单验证与发额度 | `src/app/api/paypal/verify-order/route.ts` 的捕获、用户校验和额度发放逻辑未变 | 未发现修改 |
| Webhook | `src/app/api/paypal/webhook/route.ts` 的订阅激活、续期、取消和暂停处理未变 | 未发现修改 |
| 额度查询/扣除 | `src/app/api/user/credits/route.ts` 与 `src/app/api/remove-bg/route.ts` 的额度检查和扣除边界未被增长内容/埋点改动 | 未发现修改 |
| 支付组件 | 定价页仍复用现有 `PayPalCheckout` 与 `SubscriptionPayPal`，没有新增收款实现 | 未发现修改 |

确定性差异审查应以受控运行时生成的最终差异清单复核以上路径。允许的定价页差异仅是站内内容链接；不得出现价格数值、额度套餐、订单、订阅、webhook、额度购买或收款逻辑差异。

## 7. 构建与静态检查记录

| 命令 | 审查用途 | 结果记录方式 |
| --- | --- | --- |
| `npm run build` | 构建首页、`/background-remover` 和 `/pricing`，检查 Next.js 路由编译及生产构建 | **待受控运行时执行并记录**；应确认三个路由均进入构建产物且构建退出码为 0。审查 Agent 未执行命令，不预先声称通过 |
| `node scripts/check-obvious-bugs.js` | 检查仓库约定的明显缺陷，包括首页不得渲染占位 Showcase 等静态约束 | **待受控运行时执行并记录**；以脚本退出码和输出为准。审查 Agent 未执行命令，不预先声称通过 |
| 确定性差异审查 | 核对最终差异不触及价格、套餐、PayPal 订单、订阅、webhook 或额度购买逻辑 | 待受控运行时对最终 diff 复核；本次快照审查未发现上述逻辑变化 |

运行 `next build` 时，当前 `next.config.mjs` 配置了忽略构建期 ESLint 和 TypeScript 错误；因此 `npm run build` 成功不能替代独立的类型检查或 lint。仓库 `package.json` 也未提供 `lint` 或 `type-check` script。

## 8. 遗留风险

1. 生产分析面板验证尚未完成；源代码链路明确，但需要在具备 Vercel Analytics 权限的环境中确认事件已经入库并可按页面上下文过滤。
2. 访客成功结果的 `status="watermarked"` 仅由 `X-Is-Guest` 推断，应用代码本身不合成水印，上游服务策略也未在本审查中实测。建议在生产验证时一并核对，避免将该状态解释为应用层水印保证。
3. 输出体积说明是典型范围而非固定上限；实际结果受原图尺寸、内容和上游编码影响。
4. 当前仓库没有覆盖三步漏斗的自动化端到端测试；事件检查依赖静态审查和生产面板验证。
5. Next 构建配置忽略 ESLint 和 TypeScript 构建错误，可能使与本增长改动无关的类型或 lint 问题不阻塞构建。

## 9. 审查处置

本轮未发现需要退回对应实现任务修正的源码阻断问题。实施文件保持不变；后续验收以受控运行时的构建、静态检查和最终差异记录，以及生产分析面板的明确事件查询结果为准。
