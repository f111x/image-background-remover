# 定价页与首页注册口径及链接完整性审查

- 任务：`task_df87ce0b230a4b3498f6`
- 审查基准：`1aadbd2b37dfb99a01a1d364b725503d2ae55afa`
- 审查范围：首页、定价页、共享展示组件，以及相关现有路由
- 审查性质：独立静态源码审查；本任务仅新增本文档，不修改产品源码

## 审查结论

**当前基准快照未通过注册口径与链接完整性验收，需等待并审查并行实现补丁后再做最终判定。**

本次审查确认当前快照仍存在以下问题：

1. `/pricing` 仍包含 `creditPackages`（Starter、Value、Pro Credits）一次性积分包区块，并渲染 `t("credit_packages")`；因此不符合只保留 Free、Monthly、Annual 三档的要求。
2. 定价页仍以两个 `monthlyPlans` 展示月付档位，尚未提供按 `$5/75`、`$15/300` 月付价格乘以 `12 × 0.8` 推出的年付价格，即 `$48/900` 与 `$144/3600`，也尚未显示 `Save 20% compared with monthly`。
3. 定价页 CTA 区域仍通过 `t("free_credits_on_signup")` 展示注册赠送额度，无法从当前可见源码确认其统一表述为“访客可免注册试一次；2 个免费额度需登录；每图扣 1 额度；用完停止并提示登录或购买”。
4. `src/app/page.tsx` 的 metadata description 仍为 `Start with 2 free credits`，首页正文仍主要由 Hero、Features、编辑器、UseCases 和 FAQ 组成，当前提供的共享组件快照不足以证明首页正文已明显扩写，并缺少验收要求的四类工具场景、输入输出和免费额度说明段落。
5. 首页 metadata title 仍为 `ImageTools: Practical Image Editing Online`，尚未以 `imagetoolss.com` 开头。
6. `src/app/background-remover/page.tsx` 的用户可见 FAQ 与正文使用另一套口径：称访客可继续免费处理，登录用户每个图像使用一个 credit；这与本任务统一规则“访客仅可免注册试一次、2 个免费额度需登录、1 图扣 1 额度、用完即停并提示登录或购买”存在潜在冲突。该路径可读但不在本任务的可写 claim globs 内，因此本任务未修改。
7. `src/app/tools/page.tsx` 将 Image to PDF 描述为 `Free to use, no credits required`，与全站统一的免费额度口径可能冲突；该路径同样可读但不在本任务的可写 claim globs 内，因此本任务未修改。

## 注册与免费额度口径检查

本次按以下目标规则逐项核对用户可见文案：

- 访客可以免注册试一次。
- 两个免费额度需要登录后使用。
- 每处理一张图扣除一个额度。
- 额度用完后停止处理，并提示用户登录或购买。
- 不再同时出现 `No login required` / `无需注册` 与“注册送 2 额度”两套互相冲突的说法。

| 范围 | 当前发现 | 结果 |
| --- | --- | --- |
| `/pricing` | 仍有一次性积分包；CTA 通过翻译键引用注册送额度文案，实际翻译内容未包含在可读快照中 | 未通过 |
| 首页 metadata | description 为 `Start with 2 free credits`，未说明访客一次免注册试用与登录后两个免费额度的区别 | 未通过 |
| `/background-remover` | FAQ 称访客可继续免费处理，登录处理每图使用一个 credit；与目标口径有潜在冲突 | 未通过 |
| `/tools` | Image to PDF 文案称 `no credits required` | 未通过 |
| Header / Footer / Hero / Features / UseCases / SEO Landing Page | 已读快照中未发现明确的 `No login required`、`无需注册` 或免费额度数量说明；但共享组件中的翻译键内容不在已提供文件内，无法完成所有语言的穷尽检索 | 部分通过，需最终文本检索确认 |

结论：当前实现尚未达到“所有用户可见免费额度说明一致”的验收条件。并行实现应优先修复定价页、首页、`/background-remover` 和 `/tools` 的冲突文案；如对应翻译资源不在其他任务的可写范围，应在最终合并前由具备该路径写权限的任务处理。

## 编造评价、用户数和排名检查

| 检查项 | 当前发现 | 结果 |
| --- | --- | --- |
| 虚构客户评价 | 首页渲染 `UseCases`，该组件明确说明内容是实际工作流而非客户背书；已读首页组件中未发现虚构人物、星级或证言 | 通过 |
| 虚构用户数 | 已读首页及定价页源码中未发现具体用户数量 | 通过 |
| 虚构排名 | 已读首页及定价页源码中未发现排名或第一名声明 | 通过 |
| “Most popular” | 当前定价页仍对一次性积分包和月付 Pro 使用翻译标签；该标签表达的是产品选择偏好而非市场排名，但应随旧套餐移除 | 待并行实现收敛 |

## 站内链接检查

本次按现有 App Router 文件和 sitemap 清单核对要求保留的主要链接。

| 起点 | 目标 | 现有路由证据 | 结果 |
| --- | --- | --- | --- |
| 首页 | `/pricing` | `src/app/pricing/page.tsx` | 存在 |
| 首页 | `/background-remover` | `src/app/background-remover/page.tsx` | 存在 |
| 首页工具区 | `/tools/watermark-remover` | sitemap 列出，但已提供可读文件索引未展示对应 page 文件 | 需最终文件/路由检查确认 |
| 首页工具区 | `/tools/ai-editor` | sitemap 列出，但已提供可读文件索引未展示对应 page 文件 | 需最终文件/路由检查确认 |
| 首页工具区 | `/tools/image-to-pdf` | sitemap 列出，但已提供可读文件索引未展示对应 page 文件 | 需最终文件/路由检查确认 |
| Header | `/tools/background-remover` | sitemap 列出，但已提供可读文件索引未展示对应 page 文件 | 需最终文件/路由检查确认 |
| Header | `/tools/watermark-remover` | sitemap 列出，但已提供可读文件索引未展示对应 page 文件 | 需最终文件/路由检查确认 |
| Header | `/tools/ai-editor` | sitemap 列出，但已提供可读文件索引未展示对应 page 文件 | 需最终文件/路由检查确认 |
| Header | `/tools/image-to-pdf` | sitemap 列出，但已提供可读文件索引未展示对应 page 文件 | 需最终文件/路由检查确认 |
| Header / Footer | `/faq` | `src/app/faq/page.jsx` | 存在 |
| Header / 定价页 CTA | `/login` | `src/app/login/page.tsx` | 存在 |
| 定价页 | `/background-remover` | `src/app/background-remover/page.tsx` | 存在 |

说明：`src/app/sitemap.ts` 还列出 `/privacy`、`/terms` 以及多个 SEO 和博客路由，但本次提供的可读文件快照没有展示这些目标文件，因此不能仅凭 sitemap 证明它们均为有效路由。Footer 中 `/privacy` 与 `/terms` 属于共享组件链接，不在本任务的主要验收链接清单内，但仍建议最终 CI 做全站内部链接解析检查，避免保留死链。

## 需要并行实现满足的最终检查

补丁合并后，仓库文本检索至少应确认：

- `/pricing` 不再出现 `One-time Credit Packages`，页面只展示 Free、Monthly、Annual 三档。
- 年付显示 `Save 20% compared with monthly`，并使用 `$48/900` 与 `$144/3600`。
- 首页、定价页及其共享展示组件不再组合出现 `No login required` / `无需注册` 与“注册送 2 额度”的冲突说法。
- 所有用户可见免费额度说明均明确：访客可免注册试一次，两个免费额度需登录，每图扣一个额度，用完后停止并提示登录或购买。
- 首页与定价页没有虚构评价、用户数或排名。
- `/pricing`、`/background-remover`、`/tools/*`、`/faq`、`/login` 均解析到现有路由。

## 构建与检查状态

仓库要求的确定性检查为：

```bash
npm run build
```

本审查会话没有 shell 执行能力，也没有可用的 exit code、stdout 或 stderr，因此本文不虚构构建成功或失败结果。补丁应用后的 runtime 或仓库 CI 必须执行该命令，其实际运行记录是构建结论的权威来源。本文也未执行或声称执行浏览器预览、提交、推送、合并、部署或发布。

## 审查处置

当前快照不满足最终验收，需等待定价页与首页并行实现完成后复核其实际差异，并确认共享展示组件和相邻工具页面不存在残留冲突文案。本任务未扩大写入范围，也未修改任何产品源码。
