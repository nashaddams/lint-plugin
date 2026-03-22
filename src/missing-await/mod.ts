import { getAsyncs } from "./util.ts";

/**
 * No missing await lint plugin
 */
const lintPlugin: Deno.lint.Plugin = {
  name: "lint-plugin",
  rules: {
    "no-missing-await": {
      create(context) {
        const asyncFunctions = getAsyncs();

        return {
          "CallExpression"(node) {
            if (node.callee.type === "Identifier") {
              if (
                asyncFunctions.includes(node.callee.name) &&
                node.parent.type !== "AwaitExpression"
              ) {
                context.report({
                  node,
                  message: "Missing await.",
                  hint: node.callee.name,
                  fix(fixer) {
                    return fixer.insertTextBefore(node, "await ");
                  },
                });
              }
            }

            if (
              node.callee.type === "MemberExpression" &&
              node.callee.property.type === "Identifier" &&
              node.callee.object.type === "Identifier" &&
              asyncFunctions.includes(node.callee.property.name)
            ) {
              context.report({
                node,
                message: "Missing await.",
                hint: `${node.callee.object.name}.${node.callee.property.name}`,
                fix(fixer) {
                  return fixer.insertTextBefore(node, "await ");
                },
              });
            }

            // E.g. new MyClass().asyncFn()
            if (
              node.callee.type === "MemberExpression" &&
              node.callee.property.type === "Identifier" &&
              node.callee.object.type === "NewExpression" &&
              node.callee.object.callee.type === "Identifier" &&
              asyncFunctions.includes(node.callee.property.name)
            ) {
              context.report({
                node,
                message: "Missing await.",
                hint:
                  `${node.callee.object.callee.name}.${node.callee.property.name}`,
                fix(fixer) {
                  return fixer.insertTextBefore(node, "await ");
                },
              });
            }
          },
        };
      },
    },
  },
} satisfies Deno.lint.Plugin;

export default lintPlugin;
