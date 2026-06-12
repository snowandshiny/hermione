import { createInterface, Interface } from "readline";
import { stdin as input, stdout as output } from "process";
import { BaseChatModel } from "@langchain/core/language_models/chat_models";


export interface CliAppOptions {
  chatModel: BaseChatModel;
  appName?: string;
  assistantName?: string;
  reader?: Interface;
  clearScreen?: () => void;
}

const DEFAULT_APP_NAME = "Hermione";
const DEFAULT_ASSISTANT_NAME = "Assistant";
const PROMPT = "> ";

function question(rl: Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

function printBanner(appName: string, assistantName: string): void {
  console.log(`${appName} CLI`);
  console.log("=".repeat(`${appName} CLI`.length));
  console.log(`已进入 ${assistantName} 对话模式。`);
  console.log("输入消息开始对话，使用 /help 查看命令，/exit 退出。");
  console.log("");
}

function printHelp(): void {
  console.log("可用命令：");
  console.log("  /help   查看帮助");
  console.log("  /clear  清空屏幕并重新显示欢迎信息");
  console.log("  /exit   退出 CLI");
  console.log("");
}

function printAssistantReply(assistantName: string, reply: any): void {
  console.log(`${assistantName}:`);
  console.log(reply.content.trim() === "" ? "(空响应)" : reply.content);
  console.log("");
}

function createDefaultInterface(): Interface {
  return createInterface({
    input,
    output,
    terminal: true,
  });
}

export async function startCli(options: CliAppOptions): Promise<void> {
  const appName = options.appName ?? DEFAULT_APP_NAME;
  const assistantName = options.assistantName ?? DEFAULT_ASSISTANT_NAME;
  const clearScreen = options.clearScreen ?? (() => console.clear());
  const rl = options.reader ?? createDefaultInterface();
  const ownsReader = options.reader === undefined;

  printBanner(appName, assistantName);

  try {
    while (true) {
      const rawInput = await question(rl, PROMPT);
      const message = rawInput.trim();

      if (message === "") {
        continue;
      }

      if (message === "/exit") {
        console.log("已退出。");
        break;
      }

      if (message === "/help") {
        printHelp();
        continue;
      }

      if (message === "/clear") {
        clearScreen();
        printBanner(appName, assistantName);
        continue;
      }

      try {
        const reply = await options.chatModel.invoke(message);
        printAssistantReply(assistantName, reply);
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        console.error(`${assistantName} 调用失败: ${reason}`);
        console.log("");
      }
    }
  } finally {
    if (ownsReader) {
      rl.close();
    }
  }
}
