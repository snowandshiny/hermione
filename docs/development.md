# 开发与测试说明

本文档记录 Hermione 的代码结构、构建流程和测试约定。

## 项目结构

```text
src/
  cli/        终端交互流程
  config/     .env 配置读取、校验和类型定义
  logging/    日志封装
  model/      模型 SDK 接入
  index.ts    程序入口
```

主要调用链：

```text
src/index.ts
  -> loadLLMConfig()
  -> createOpenAIChatModel()
  -> startCli()
```

## 构建

生产构建命令：

```bash
npm run build
```

该命令执行 `tsc`，使用根目录 `tsconfig.json`。当前 `tsconfig.json` 会排除 `src/**/*.test.ts`，因此生产构建不会输出测试文件。

## 测试约定

测试只能使用语言标准库，不引入第三方测试框架。

TypeScript/JavaScript 测试使用：

- `node:test`
- `node:assert/strict`

不要使用：

- `vitest`
- `jest`
- `mocha`
- `chai`
- `sinon`
- `describe` / `it` / `expect` / `vi`

## TypeScript 测试流程

测试命令：

```bash
npm test
```

当前脚本：

```bash
tsc -p tsconfig.test.json && node --test $(find dist -name '*.test.js' -print)
```

流程说明：

1. `tsconfig.test.json` 继承 `tsconfig.json`。
2. 测试配置覆盖 `exclude`，允许编译 `src/**/*.test.ts`。
3. TypeScript 测试会编译到 `dist/**/*.test.js`。
4. Node 标准库测试运行器执行编译后的 JavaScript 测试文件。

## 新增测试建议

新增测试文件时，优先放在被测模块旁边：

```text
src/config/env.ts
src/config/env.test.ts
```

测试文件示例：

```ts
import assert from "node:assert/strict";
import test from "node:test";

test("example", () => {
  assert.equal(1 + 1, 2);
});
```

需要替代 mock 框架时，优先使用手写 fake/stub，或使用 Node 标准库 `node:test` 提供的 mock 能力。
