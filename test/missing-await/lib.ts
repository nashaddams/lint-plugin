export async function asyncFnFromLib() {
  await new Promise((r) => setTimeout(r, 0));
}
