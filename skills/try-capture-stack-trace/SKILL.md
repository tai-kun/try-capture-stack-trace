---
name: try-capture-stack-trace
description: "Use when capturing stack traces on custom Error classes or objects across JavaScript runtimes with try-capture-stack-trace. Covers installation, named imports, constructorOpt usage, and cross-runtime best practices."
---

# try-capture-stack-trace

## Overview

`try-capture-stack-trace` provides `tryCaptureStackTrace`, a small utility function that captures a stack trace only in runtimes where `Error.captureStackTrace()` is available. It is ESM-only (`"type": "module"`), sets `"sideEffects": false`, and works in Node.js `>=22.0.0` and browsers.

While `Error.captureStackTrace()` exists in V8-based runtimes such as Node.js and Chromium, it is not defined in every JavaScript runtime. Using `tryCaptureStackTrace` avoids repeating runtime feature checks at every call site.

## Installation

```sh
npm i try-capture-stack-trace
```

## Imports

The package root exposes only the named export `tryCaptureStackTrace`. Default imports cannot be used.

```ts
import { tryCaptureStackTrace } from "try-capture-stack-trace";
```

## Basic Usage

```ts
import { tryCaptureStackTrace } from "try-capture-stack-trace";

export class AppError extends Error {
  public constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "AppError";
    tryCaptureStackTrace(this, new.target);
  }
}
```

## API Specification

```ts
function tryCaptureStackTrace(targetObject: object, constructorOpt?: Function): void;
```

- `targetObject`: The target object on which to define the `stack` property.
- `constructorOpt`: An optional function (such as a constructor or factory function) to exclude from the captured stack trace.
- Calls `Error.captureStackTrace(targetObject, constructorOpt)` only when `typeof Error.captureStackTrace === "function"`. In runtimes where it is not defined, the function does nothing and returns `undefined`.

## Best Practices

### 1. Pass `new.target` in custom error constructors

In error classes that may be subclassed, pass `new.target` rather than the base class name as the second argument. This excludes internal constructor frames from the stack trace even when instantiating a subclass.

Recommended:

```ts
export class BaseError extends Error {
  public constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    tryCaptureStackTrace(this, new.target);
  }
}
```

Avoid:

```ts
export class BaseError extends Error {
  public constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    tryCaptureStackTrace(this, BaseError);
  }
}
```

### 2. Pass the helper or factory function itself as `constructorOpt`

When calling `tryCaptureStackTrace` inside a helper or assertion function that creates and throws an error, pass that function itself as the second argument. This puts the caller's location at the top of the stack trace and makes the source of the failure easier to locate.

```ts
function assertNonEmpty(value: string): void {
  if (value.length === 0) {
    const error = new Error("Value must not be empty");
    tryCaptureStackTrace(error, assertNonEmpty);
    throw error;
  }
}
```

### 3. Do not assume `stack` is always populated

In runtimes without `Error.captureStackTrace()`, `tryCaptureStackTrace` is a no-op. When targeting a plain object, `stack` may remain `undefined` depending on the runtime, so check its presence before reading it.

```ts
const target: { stack?: string } = {};
tryCaptureStackTrace(target);

if (typeof target.stack === "string") {
  console.error(target.stack);
}
```
