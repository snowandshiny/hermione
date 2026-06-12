import { BaseChatModel } from "@langchain/core/language_models/chat_models";
import { ChatOpenAI } from "@langchain/openai";

import { LLMConfig } from "../config";


export function createOpenAIChatModel(
  config: LLMConfig,
): BaseChatModel {
  return new ChatOpenAI({
    model: config.LLM_MODEL_NAME,
    temperature: config.LLM_TEMPERATURE,
    maxTokens: config.LLM_MAX_TOKENS,
    timeout: config.LLM_TIMEOUT_MS,
    maxRetries: 0,
    apiKey: config.LLM_API_KEY,
    useResponsesApi: false,
    configuration: {
      baseURL: config.LLM_BASE_URL,
    },
  });
}
