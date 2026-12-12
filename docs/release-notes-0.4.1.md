# dsh-image-forge 0.4.1

本版是 DSH 0.3 RC 兼容性修复，不包含生图协议、工具参数、画板数据或工作台交互的功能变更。

## DSH 与 Node 兼容性

- 插件现在要求 DSH `^0.3.0-rc.1`，不再声明兼容 DSH 0.2。
- Node 要求与 DSH 0.3 对齐：`^24.22.3 || >=26.13.1`。
- `@deepseek-ai/dsh-tools`、`dsh-skill`、`dsh-llm` 的 peer/dev 版本统一到 `0.3.0-rc.1`；Cordis 使用 `4.2.x`，Schemastery 使用 `3.20.x`。
- `@modelcontextprotocol/client` 改为可选 peer；宿主未提供时仍按既有行为回退 HTTP 后端。

## 安装与验证

- 新增 DSH 0.3 安装 smoke，CI 会实际把打包产物加入临时 profile，验证版本门限和 bundle 组合。
- CI 与 Release 改用 Node 24.22.3，覆盖 DSH 0.3 的实际运行时要求。
- 发布后使用全新 profile 从 npm 安装，再做设置页、工作台、画布和工具注册冒烟。

## 兼容性说明

- DSH 0.2 用户继续使用 0.4.0；升级到 0.4.1 前必须先升级 DSH。
- 已有画板 JSON、成果图和配置字段无需迁移。
- 本版不执行真实 ComfyUI 生图验收；发布验收只覆盖插件安装、加载与 UI/工具冒烟。
