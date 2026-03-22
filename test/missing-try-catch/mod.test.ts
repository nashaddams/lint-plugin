import { assertEquals } from "@std/assert";
import plugin from "../../src/missing-try-catch/mod.ts";

Deno.test("missing-try-catch", () => {
  const diagnostics = Deno.lint.runPlugin(
    plugin,
    "usage.ts", // Dummy filename, file doesn't need to exist.
    Deno.readTextFileSync(`${import.meta.dirname}/usage.ts`),
  ).map(({ range: _, fix: __, ...rest }) => ({ ...rest }));

  assertEquals(diagnostics, [
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (function)",
      hint: "throwableFromLib",
    },
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (function)",
      hint: "throwableFn",
    },
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (function)",
      hint: "throwableArrowFn",
    },
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (function)",
      hint: "throwableFnExpr",
    },
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (static class method)",
      hint: "ThrowableClass",
    },
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (class constructor)",
      hint: "ThrowableClass",
    },
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (class instance)",
      hint: "ThrowableClass.throwableMethod",
    },
    {
      id: "lint-plugin/no-missing-try-catch",
      message: "Throwable not handled. (class constructor)",
      hint: "ThrowableClass",
    },
  ]);
});
