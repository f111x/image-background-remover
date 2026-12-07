# 统一漏斗埋点契约

适用范围：首页（`page="home"`）与 `/remove-background` 工具页（`page="background-remover"`）。两处工具流程必须使用同一套事件名和属性口径。

## 事件与公共属性

| 事件名 | 含义 | 必填属性 | 触发时机 |
| --- | --- | --- | --- |
| `fun:use` | 用户提交了一次工具处理请求 | `page`, `tool` | 用户点击提交且请求实际发出前；每次提交最多一次 |
| `fun:result` | 工具成功产生了可用的处理结果 | `page`, `tool`, `status` | 服务端响应成功、响应确认为图片且结果 Blob 非空后；每个成功请求最多一次 |
| `fun:export` | 用户执行了真实的结果导出/下载动作 | `page`, `tool` | 用户点击下载且已有可用结果、准备触发下载时；每次真实导出动作一次 |

公共属性取值：

- `page`: `home` 或 `background-remover`。
- `tool`: 固定为 `background-remover`。
- `status`（仅 `fun:result`）: `ready` 表示普通可用结果；`watermarked` 表示访客试用产生带水印结果。

## 成功提交语义

一次有效提交应按以下顺序记录：

1. 请求发出前记录一次 `fun:use`。
2. 请求成功且已取得非空图片结果后记录一次 `fun:result`。
3. 用户随后点击下载时，才记录一次 `fun:export`。

因此一次成功处理对应一次 `fun:use` 和一次 `fun:result`；上传、预览、渲染结果本身均不记录这些事件。

## 失败语义

- 请求失败、HTTP 响应失败、响应不是图片或结果 Blob 为空时，不记录 `fun:result`。
- 已开始提交请求的失败尝试可以保留对应的 `fun:use`，但不能产生 `fun:result` 或 `fun:export`。
- 上传前校验失败（例如格式或大小不合法）没有提交请求，不记录 `fun:use`。

## 导出语义

`fun:export` 只对应用户触发的真实下载动作：

- 必须已有成功的处理结果。
- 仅在下载按钮的点击处理函数中记录，不得放在结果渲染、状态更新或组件 effect 中。
- 每次实际点击下载记录一次；组件重渲染不得重复记录。
- 下载处理函数因不存在结果而提前返回时，不记录 `fun:export`。

## 现有实现核对

当前实现以 `src/lib/analytics.ts` 的 `trackFunEvent`、`trackToolExport` 为统一入口，并在 `src/components/tools/background-remover/editor.tsx` 的提交、成功结果和下载处理路径中使用：

- `handleRemoveBackground` 在发起请求前记录 `fun:use`。
- 同一函数仅在成功响应、非图片响应校验失败前以及非空图片 Blob 校验通过后记录 `fun:result`。
- `handleDownload` 仅在存在 `resultImage` 时记录 `fun:export`，随后执行下载链接点击。

后续首页与 `/remove-background` 页面任务应复用上述适配器和语义，不得在页面挂载或结果渲染阶段记录 `fun:use`、`fun:result` 或 `fun:export`。
