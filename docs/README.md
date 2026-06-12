# Hermione 文档

这里存放 Hermione CLI 的补充说明。根目录 `README.md` 保留快速开始信息，`docs/` 下的文档用于记录更具体的配置、运行和开发约定。

## 文档索引

- [配置说明](./configuration.md)：说明 `.env` 字段、默认值和常见配置错误。
- [CLI 使用说明](./cli-usage.md)：说明交互式命令、运行方式和当前能力边界。
- [开发与测试说明](./development.md)：说明项目结构、构建流程和标准库测试约定。

## 当前定位

Hermione 是一个 TypeScript CLI 聊天工具。当前版本使用 `@langchain/openai` 调用 OpenAI 兼容的 Chat Completions 接口，并通过 `.env` 管理模型配置。
