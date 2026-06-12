import { startCli } from "./cli";
import { createOpenAIChatModel } from "./model";
import { LLMConfigError, loadLLMConfig } from "./config";
import { getLogger } from "./logging";

async function main(): Promise<void> {
  try {
    const config = loadLLMConfig();
    const logger = getLogger();
    logger.info(`LLM 配置: ${JSON.stringify(config)}`);

    const chatModel = createOpenAIChatModel(config);



    await startCli({
      appName: "Hermione",
      assistantName: "LLM Assistant",
      chatModel,
    });
  } catch (error) {
    if (error instanceof LLMConfigError) {
      console.error(`LLM 配置错误: ${error.message}`);
      process.exitCode = 1;
      return;
    }

    throw error;
  }
}

void main();
