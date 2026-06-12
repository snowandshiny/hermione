export interface LLMConfig {
  LLM_BASE_URL: string;
  LLM_API_KEY: string;
  LLM_MODEL_NAME: string;
  LLM_MAX_TOKENS?: number;
  LLM_TEMPERATURE?: number;
  LLM_TIMEOUT_MS?: number;
}