import missingAwait from "./src/missing-await/mod.ts";
import missingTryCatch from "./src/missing-try-catch/mod.ts";

/**
 * Lint plugin
 */
const lintPlugin: Deno.lint.Plugin = {
  name: "lint-plugin",
  rules: {
    ...missingAwait.rules,
    ...missingTryCatch.rules,
  },
} satisfies Deno.lint.Plugin;

export default lintPlugin;
