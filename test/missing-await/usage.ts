import { asyncFnFromLib } from "./lib.ts";

asyncFnFromLib();

async function asyncFn() {
  await new Promise((r) => setTimeout(r, 0));
}

asyncFn();

const asyncArrowFn = async () => {
  await new Promise((r) => setTimeout(r, 0));
};

asyncArrowFn();

const asyncFnExpr = async function () {
  await new Promise((r) => setTimeout(r, 0));
};

asyncFnExpr();

class AsyncClass {
  static async asyncStatic() {
    await new Promise((r) => setTimeout(r, 0));
  }

  async asyncMethod() {
    await new Promise((r) => setTimeout(r, 0));
  }
}

AsyncClass.asyncStatic();

const asyncClassInstance = new AsyncClass();
asyncClassInstance.asyncMethod();

new AsyncClass().asyncMethod();
