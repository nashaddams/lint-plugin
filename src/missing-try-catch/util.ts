import { Project, SyntaxKind } from "@ts-morph/ts-morph";

export function getThrowables(fileGlobs: string[] = ["**/*.ts"]): {
  throwableFunctions: string[];
  throwableClassConstructors: { class: string; method: "constructor" }[];
  throwableClassMethods: { class: string; method: string }[];
  throwableClassInstances: { class: string; instance: string }[];
} {
  const project = new Project();
  project.addSourceFilesAtPaths(fileGlobs);
  const files = project.getSourceFiles();

  const throwableFunctions = files
    .flatMap((file) => file.getFunctions())
    .filter((fn) =>
      fn.getBody()?.getDescendantsOfKind(SyntaxKind.ThrowStatement).length
    )
    .map((fn) => fn.getName())
    .filter((a): a is string => !!a);

  const throwableArrowFunctions = files
    .flatMap((file) => file.getVariableDeclarations())
    .filter((vd) =>
      vd
        .getInitializerIfKind(SyntaxKind.ArrowFunction)
        ?.getDescendantsOfKind(SyntaxKind.ThrowStatement).length
    )
    .map((vd) => vd.getName());

  const throwableFunctionExpressions = files
    .flatMap((file) => file.getVariableDeclarations())
    .filter((vd) =>
      vd
        .getInitializerIfKind(SyntaxKind.FunctionExpression)
        ?.getDescendantsOfKind(SyntaxKind.ThrowStatement).length
    )
    .map((vd) => vd.getName());

  const throwableClassConstructors = files
    .flatMap((file) => file.getClasses())
    .flatMap((c) => c.getConstructors())
    .filter((c) => c.getDescendantsOfKind(SyntaxKind.ThrowStatement))
    .map((c) => {
      const className = c
        .getParentIfKind(SyntaxKind.ClassDeclaration)
        ?.getName();

      if (className) {
        return {
          class: className,
          method: "constructor",
        };
      }
    })
    .filter((a): a is { class: string; method: "constructor" } => !!a);

  const throwableClassMethods = files
    .flatMap((file) => file.getClasses())
    .flatMap((c) => c.getMethods())
    .filter((m) => m.getDescendantsOfKind(SyntaxKind.ThrowStatement).length)
    .map((m) => {
      const className = m
        .getParentIfKind(SyntaxKind.ClassDeclaration)
        ?.getName();
      const methodName = m.getName();

      if (className && methodName) {
        return {
          class: className,
          method: methodName,
        };
      }
    })
    .filter((a): a is { class: string; method: string } => !!a);

  const throwingClasses = [
    ...new Set([
      ...throwableClassMethods.map((tcm) => tcm?.class),
      ...throwableClassConstructors.map((tcc) => tcc?.class),
    ]),
  ];

  const throwableClassInstances = files
    .flatMap((file) => file.getVariableDeclarations())
    .map((vd) => {
      const newExpr = vd
        .getInitializerIfKind(SyntaxKind.NewExpression)
        ?.print();

      for (const tc of throwingClasses) {
        if (newExpr?.includes(`new ${tc}`)) {
          return {
            class: tc,
            instance: vd.getName(),
          };
        }
      }
    })
    .filter((a): a is { class: string; instance: string } => !!a);

  return {
    throwableFunctions: [
      ...throwableFunctions,
      ...throwableArrowFunctions,
      ...throwableFunctionExpressions,
    ],
    throwableClassConstructors: throwableClassConstructors,
    throwableClassMethods: throwableClassMethods,
    throwableClassInstances: throwableClassInstances,
  };
}

// TODO: make it work, still wonky when looking for top-level try/catch
export function isInTryCatch(node: Deno.lint.Node): boolean {
  let current = node;
  while (current) {
    if (current.type === "TryStatement") {
      return true;
    }

    // Exit if root program reached
    if (current.type === "Program") {
      return false;
    }

    // deno-lint-ignore no-explicit-any
    current = (current as any).parent as Deno.lint.Node;
  }
  return false;
}
