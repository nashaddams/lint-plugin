import { assertEquals } from "@std/assert";
import plugin from "../../src/missing-await/mod.ts";

Deno.test("missing-await", () => {
  const diagnostics = Deno.lint.runPlugin(
    plugin,
    "usage.ts", // Dummy filename, file doesn't need to exist.
    Deno.readTextFileSync(`${import.meta.dirname}/usage.ts`),
  ).map(({ range: _, fix: __, ...rest }) => ({ ...rest }));

  assertEquals(diagnostics, [
    {
      id: "lint-plugin/no-missing-await",
      message: "Missing await.",
      hint: "asyncFnFromLib",
    },
    {
      id: "lint-plugin/no-missing-await",
      message: "Missing await.",
      hint: "asyncFn",
    },
    {
      id: "lint-plugin/no-missing-await",
      message: "Missing await.",
      hint: "asyncArrowFn",
    },
    {
      id: "lint-plugin/no-missing-await",
      message: "Missing await.",
      hint: "asyncFnExpr",
    },
    {
      id: "lint-plugin/no-missing-await",
      message: "Missing await.",
      hint: "AsyncClass.asyncStatic",
    },
    {
      id: "lint-plugin/no-missing-await",
      message: "Missing await.",
      hint: "asyncClassInstance.asyncMethod",
    },
    {
      id: "lint-plugin/no-missing-await",
      message: "Missing await.",
      hint: "AsyncClass.asyncMethod",
    },
  ]);
});
