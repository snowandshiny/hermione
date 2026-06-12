import { existsSync, readFileSync } from "fs";
import { resolve } from "path";
import { LLMConfig } from "./interface";

// 默认环境变量文件名
const DEFAULT_ENV_FILE_NAME = resolve(__dirname, "../../.env");

export class LLMConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LLMConfigError";
  }
}

function parseEnvValue(rawValue: string): string {
  const value = rawValue.trim();

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }

  return value;
}

function parseDotEnv(content: string): Record<string, string> {
  const result: Record<string, string> = {};
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed === "" || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex <= 0) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1);

    if (key !== "") {
      result[key] = parseEnvValue(value);
    }
  }

  return result;
}

function readDotEnvFile(envFilePath?: string): Record<string, string> {
  const filePath = resolve(envFilePath ?? DEFAULT_ENV_FILE_NAME);

  if (!existsSync(filePath)) {
    return {};
  }

  const fileContent = readFileSync(filePath, "utf8");

  return parseDotEnv(fileContent);
}

function readRequiredString(
  env: Record<string, string | undefined>,
  key: string,
): string {
  const value = env[key]?.trim();

  if (!value) {
    throw new LLMConfigError(
      `缺少必填配置 ${key}，请在 .env 中提供后重试。`,
    );
  }

  return value;
}


function readOptionalNumber(
  env: Record<string, string | undefined>,
  key: string,
): number | undefined {
  const rawValue = env[key]?.trim();
  if (!rawValue) {
    return undefined;
  }

  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed)) {
    throw new LLMConfigError(
      `配置 ${key} 必须是合法数字，当前值为 "${rawValue}"。`,
    );
  }

  return parsed;
}

export function loadLLMConfig(envFilePath?: string): LLMConfig {
  // load environment variables
  const fileEnv = readDotEnvFile(envFilePath);

  // merge environment variables
  const mergedEnv: Record<string, string | undefined> = {
    ...fileEnv,
    ...process.env,
  };

  const maxTokens = readOptionalNumber(mergedEnv, "LLM_MAX_TOKENS");
  if (maxTokens !== undefined && maxTokens <= 0) {
    throw new LLMConfigError("配置 LLM_MAX_TOKENS 必须大于 0。");
  }

  const temperature = readOptionalNumber(mergedEnv, "LLM_TEMPERATURE");
  if (temperature !== undefined && (temperature < 0 || temperature > 2)) {
    throw new LLMConfigError("配置 LLM_TEMPERATURE 必须位于 0 到 2 之间。");
  }


  const timeoutMs = readOptionalNumber(mergedEnv, "LLM_TIMEOUT_MS") ?? 30_000;
  if (timeoutMs <= 0) {
    throw new LLMConfigError("配置 LLM_TIMEOUT_MS 必须大于 0。");
  }

  return {
    LLM_BASE_URL: readRequiredString(mergedEnv, "LLM_BASE_URL"),
    LLM_API_KEY: readRequiredString(mergedEnv, "LLM_API_KEY"),
    LLM_MODEL_NAME: readRequiredString(mergedEnv, "LLM_MODEL_NAME"),
    LLM_MAX_TOKENS: maxTokens,
    LLM_TEMPERATURE: temperature,
    LLM_TIMEOUT_MS: timeoutMs,
  };
}
