# 配置说明

Hermione 启动时会读取项目根目录下的 `.env` 文件，并将系统环境变量覆盖到文件配置之上。配置加载逻辑位于 `src/config/env.ts`。

## 必填配置

```dotenv
LLM_BASE_URL=your_base_url
LLM_API_KEY=your_api_key
LLM_MODEL_NAME=your_model_name
```

- `LLM_BASE_URL`：OpenAI 兼容接口的基础地址。
- `LLM_API_KEY`：接口鉴权密钥，会作为 SDK 的 `apiKey` 传入。
- `LLM_MODEL_NAME`：模型名称，会作为 Chat Completions 请求中的 `model` 使用。

## 可选配置

```dotenv
LLM_MAX_TOKENS=1024
LLM_TEMPERATURE=0.7
LLM_TIMEOUT_MS=30000
```

- `LLM_MAX_TOKENS`：最大输出 token 数，必须大于 `0`。
- `LLM_TEMPERATURE`：采样温度，必须位于 `0` 到 `2` 之间。
- `LLM_TIMEOUT_MS`：请求超时时间，单位为毫秒，必须大于 `0`，默认值为 `30000`。

## 最小配置示例

```dotenv
LLM_BASE_URL=your_base_url
LLM_API_KEY=your_api_key
LLM_MODEL_NAME=your_model_name
```

## 配置校验

启动阶段会校验必填项和数字配置：

- 缺少 `LLM_BASE_URL`、`LLM_API_KEY` 或 `LLM_MODEL_NAME` 时，程序会打印 `LLM 配置错误` 并退出。
- `LLM_MAX_TOKENS`、`LLM_TEMPERATURE`、`LLM_TIMEOUT_MS` 不是合法数字时，程序会打印具体字段名和值。
- 数值超出允许范围时，程序会打印对应的范围要求。

## 注意事项

当前模型交互通过 `@langchain/openai` 的 `ChatOpenAI` 创建，`LLM_BASE_URL` 会传入 SDK 的 `configuration.baseURL`。如果接口路径、鉴权头或网关规则与 OpenAI 兼容接口不同，需要先确认网关提供的 SDK 兼容配置方式。
