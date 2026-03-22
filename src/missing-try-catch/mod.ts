import { getThrowables, isInTryCatch } from "./util.ts";

/**
 * No missing try catch lint plugin
 */
const lintPlugin: Deno.lint.Plugin = {
  name: "lint-plugin",
  rules: {
    "no-missing-try-catch": {
      create(context) {
        const {
          throwableFunctions,
          throwableClassConstructors,
          throwableClassMethods,
          throwableClassInstances,
        } = getThrowables();

        return {
          "NewExpression"(node) {
            // Throwing constructors
            if (
              node.callee.type === "Identifier" &&
              throwableClassConstructors.map((tc) => tc?.class).includes(
                node.callee.name,
              ) &&
              !isInTryCatch(node)
            ) {
              context.report({
                node,
                message: "Throwable not handled. (class constructor)",
                hint: node.callee.name,
              });
            }
          },
          "CallExpression"(node) {
            const { callee } = node;

            if (
              callee.type === "Identifier" &&
              throwableFunctions.includes(callee.name) &&
              !isInTryCatch(node)
            ) {
              context.report({
                node,
                message: "Throwable not handled. (function)",
                hint: callee.name,
              });
            }

            if (callee.type === "MemberExpression") {
              let classOrInstanceName = "";
              let staticClassOrInstanceMethod = "";

              if (callee.object.type === "Identifier") {
                classOrInstanceName = callee.object.name;
              }
              if (callee.property.type === "Identifier") {
                staticClassOrInstanceMethod = callee.property.name;
              }

              if (classOrInstanceName && staticClassOrInstanceMethod) {
                // Static class methods
                if (
                  throwableClassMethods.find((cm) =>
                    cm.class === classOrInstanceName &&
                    cm.method === staticClassOrInstanceMethod
                  ) &&
                  !isInTryCatch(node)
                ) {
                  context.report({
                    node,
                    message: "Throwable not handled. (static class method)",
                    hint: (() => {
                      if (classOrInstanceName) {
                        return classOrInstanceName;
                      } else if (staticClassOrInstanceMethod) {
                        return staticClassOrInstanceMethod;
                      }
                      return undefined;
                    })(),
                  });
                }

                // Class instance methods
                const instanceClass = throwableClassInstances.find((ci) =>
                  ci.instance === classOrInstanceName
                )?.class;
                const instanceMethod = throwableClassMethods.find((cm) =>
                  cm.class === instanceClass &&
                  cm.method === staticClassOrInstanceMethod
                )?.method;

                if (instanceMethod && !isInTryCatch(node)) {
                  context.report({
                    node,
                    message: "Throwable not handled. (class instance)",
                    hint: `${instanceClass}.${instanceMethod}`,
                  });
                }
              }
            }
          },
        };
      },
    },
  },
} satisfies Deno.lint.Plugin;

export default lintPlugin;
