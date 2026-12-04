import { vi, test, describe } from "vite-plus/test";

import { tryCaptureStackTrace } from "../src/index.js";

interface StackTarget {
  stack?: string;
}

function noopConstructor(): void {}

describe("tryCaptureStackTrace", () => {
  describe("Error.captureStackTrace が利用可能な環境の場合", () => {
    test.runIf(typeof Error.captureStackTrace === "function")(
      "targetObject に stack プロパティーが追加され、指定された関数以降のトレースが除外される",
      ({ expect }) => {
        // 準備
        const targetObject: StackTarget = {};
        function internalConstructor(): void {
          tryCaptureStackTrace(targetObject, internalConstructor);
        }

        // 実行
        internalConstructor();

        // 検証
        expect(targetObject.stack).toBeTypeOf("string");
        expect(targetObject.stack).not.toContain("internalConstructor");
      },
    );

    test.runIf(typeof Error.captureStackTrace === "function")(
      "constructorOpt を省略したときも targetObject に stack プロパティーが追加される",
      ({ expect }) => {
        // 準備
        const targetObject: StackTarget = {};

        // 実行
        tryCaptureStackTrace(targetObject);

        // 検証
        expect(targetObject.stack).toBeTypeOf("string");
      },
    );

    test("Error.captureStackTrace に targetObject と constructorOpt がそのまま渡される", ({
      expect,
    }) => {
      // 準備
      const originalDescriptor = Object.getOwnPropertyDescriptor(Error, "captureStackTrace");
      const spy = vi.fn();
      Object.defineProperty(Error, "captureStackTrace", {
        value: spy,
        writable: true,
        enumerable: false,
        configurable: true,
      });
      const targetObject: StackTarget = {};

      try {
        // 実行
        tryCaptureStackTrace(targetObject, noopConstructor);

        // 検証
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy).toHaveBeenCalledWith(targetObject, noopConstructor);
      } finally {
        if (originalDescriptor) {
          Object.defineProperty(Error, "captureStackTrace", originalDescriptor);
        } else {
          Reflect.deleteProperty(Error, "captureStackTrace");
        }
      }
    });
  });

  describe("Error.captureStackTrace が未定義の環境の場合", () => {
    test("targetObject は変更されずエラーも発生しない", ({ expect }) => {
      // 準備
      const originalDescriptor = Object.getOwnPropertyDescriptor(Error, "captureStackTrace");
      Reflect.deleteProperty(Error, "captureStackTrace");
      const targetObject: StackTarget = {};

      try {
        // 実行
        tryCaptureStackTrace(targetObject, noopConstructor);

        // 検証
        expect(targetObject).not.toHaveProperty("stack");
      } finally {
        if (originalDescriptor) {
          Object.defineProperty(Error, "captureStackTrace", originalDescriptor);
        }
      }
    });
  });
});
