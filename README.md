# Hermione

Hermione 是一个基于 TypeScript 的命令行对话工具。当前版本通过 `readline` 提供交互式 CLI，并基于 `@langchain/openai` 调用 OpenAI 兼容的 Chat Completions 接口完成最小单轮问答。

## 项目简介

项目入口位于 `src/index.ts`。启动后会加载根目录 `.env` 中的 LLM 配置，创建聊天客户端，然后进入终端对话循环。这个项目适合本地快速验证模型接入、测试系统提示词，以及体验一个参考 `Claude Code` 风格的基础 CLI 对话流程。

更多说明见 [docs](./docs/README.md)：

- [配置说明](./docs/configuration.md)
- [CLI 使用说明](./docs/cli-usage.md)
- [开发与测试说明](./docs/development.md)

## 当前核心能力

- 交互式 CLI 对话：启动后可直接在终端输入消息并获取模型回复。
- 基础内置命令：
  - `/help`：显示帮助信息
  - `/clear`：清空屏幕并重新显示欢迎信息
  - `/exit`：退出 CLI
- 单轮请求调用：每次只发送当前用户输入；不会自动携带历史上下文。
- 可配置模型参数：支持 `LLM_MODEL_NAME`，同时兼容`LLM_TEMPERATURE`、`LLM_MAX_TOKENS`、`LLM_TIMEOUT_MS`。
- 配置校验与错误提示：缺少必填项、数字格式错误、取值越界时会在启动阶段直接报错；如果接口返回 HTML 或其他非 JSON 内容，会提示可能命中了前端页面或错误路径，并建议检查 `LLM_API_PATH`。

## 能力边界

以下内容按当前实现尚未提供：

- 多轮对话记忆：当前不会保存或回传历史消息。
- 流式输出：回复会在接口返回完整结果后一次性打印。
- 丰富的 CLI 参数：当前通过 `.env` 配置运行，没有实现如 `--model`、`--env-file` 之类的命令行参数。
- 会话持久化：退出 CLI 后不会保存任何对话内容。
- 富媒体或工具调用：当前只支持纯文本输入输出。

## 环境要求

- Node.js 18 或更高版本
- npm
- 可用的 LLM API Key

## 安装步骤

1. 安装依赖：

```bash
npm install
```

2. 复制示例配置文件：

```bash
cp .env.example .env
```

3. 按下文填写必填和可选配置。

4. 启动 CLI：

```bash
npm run dev
```

## `.env` 配置说明

CLI 启动时默认读取项目根目录下的 `.env` 文件；同名系统环境变量会覆盖 `.env` 中的值。

必填项：

```dotenv
LLM_API_KEY=你的密钥
LLM_MODEL_NAME=模型名称
LLM_BASE_URL=your-base-url
```

可选项：

```dotenv
LLM_TEMPERATURE=0.7
LLM_MAX_TOKENS=1024
LLM_TIMEOUT_MS=30000
```

字段说明：

- `LLM_API_KEY`：调用接口所需的 Bearer Token。
- `LLM_MODEL_NAME`：请求体中的模型名。
- `LLM_BASE_URL`：接口基础 URL。
- `LLM_TEMPERATURE`：可选，必须是 `0` 到 `2` 之间的数字。
- `LLM_MAX_TOKENS`：可选，必须大于 `0`。
- `LLM_TIMEOUT_MS`：可选，请求超时时间，单位毫秒，默认 `30000`。
- `LLM_SYSTEM_PROMPT`：可选，作为每次请求的 system message。

可直接参考项目中的 [.env.example](file:///Users/snowtiger/Bytedance/hermione/.env.example)。

一个最小可用配置示例：

```dotenv
LLM_BASE_URL=your-base-url
LLM_API_KEY=your-api-key
LLM_MODEL_NAME=your-model
```

## 运行命令

开发模式：

```bash
npm run dev
```

编译：

```bash
npm run build
```

运行编译产物：

```bash
npm run start
```

## CLI 基本用法

启动后会看到欢迎信息，随后进入输入提示符：

```text
Hermione CLI
============
已进入 LLM Assistant 对话模式。
输入消息开始对话，使用 /help 查看命令，/exit 退出。
```

基本操作：

- 直接输入任意非空文本并回车，程序会向模型发起一次单独请求。
- 输入 `/help` 查看内置命令。
- 输入 `/clear` 清屏并重新显示欢迎信息。
- 输入 `/exit` 结束会话。

交互示例：

```text
> 介绍一下你自己
LLM Assistant:
...

> /help
可用命令：
  /help   查看帮助
  /clear  清空屏幕并重新显示欢迎信息
  /exit   退出 CLI
```

## 测试命令

执行测试：

```bash
npm test
```

执行构建：

```bash
npm run build
```

当前仓库包含的最小验证：

- `npm test` 会先通过 `tsconfig.test.json` 编译 TypeScript 测试，再使用 `node --test` 执行 `dist/**/*.test.js`

## 常见错误提示

1. 缺少必填配置

```text
LLM 配置错误: 缺少必填配置 LLM_API_KEY，请在 .env 中提供后重试。
```

排查：

- 检查项目根目录是否存在 `.env`
- 检查是否配置了 `LLM_API_KEY` 和 `LLM_MODEL_NAME`

2. 数字配置格式错误

```text
LLM 配置错误: 配置 LLM_TIMEOUT_MS 必须是合法数字，当前值为 "abc"。
```

排查：

- `LLM_TEMPERATURE`、`LLM_MAX_TOKENS`、`LLM_TIMEOUT_MS` 必须是合法数字

3. 数值范围不合法

```text
LLM 配置错误: 配置 LLM_TEMPERATURE 必须位于 0 到 2 之间。
LLM 配置错误: 配置 LLM_MAX_TOKENS 必须大于 0。
LLM 配置错误: 配置 LLM_TIMEOUT_MS 必须大于 0。
```
