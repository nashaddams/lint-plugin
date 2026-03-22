import { Project, SyntaxKind } from "@ts-morph/ts-morph";

export function getAsyncs(fileGlobs: string[] = ["**/*.ts"]): string[] {
  const project = new Project();
  project.addSourceFilesAtPaths(fileGlobs);
  const files = project.getSourceFiles();

  const asyncFunctions = files
    .flatMap((file) => file.getFunctions())
    .filter((fn) => fn.isAsync())
    .map((fn) => fn.getName())
    .filter((a): a is string => !!a);

  const asyncArrowFunctions = files
    .flatMap((file) => file.getVariableDeclarations())
    .filter((vd) =>
      vd.getInitializerIfKind(SyntaxKind.ArrowFunction)?.isAsync()
    )
    .map((i) => i.getName());

  const asyncFunctionExpressions = files
    .flatMap((file) => file.getVariableDeclarations())
    .filter((vd) =>
      vd.getInitializerIfKind(SyntaxKind.FunctionExpression)?.isAsync()
    )
    .map((i) => i.getName());

  const asyncClassMethods = files
    .flatMap((file) => file.getClasses())
    .flatMap((c) => c.getMethods())
    .filter((m) => m.isAsync())
    .map((m) => m.getName());

  return [
    ...asyncFunctions,
    ...asyncArrowFunctions,
    ...asyncFunctionExpressions,
    ...asyncClassMethods,
  ];
}
