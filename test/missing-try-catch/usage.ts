import { throwableFromLib } from "./lib.ts";

throwableFromLib();

function throwableFn() {
  throw new Error();
}

throwableFn();

const throwableArrowFn = () => {
  throw new Error();
};

throwableArrowFn();

const throwableFnExpr = function () {
  throw new Error();
};

throwableFnExpr();

class ThrowableClass {
  constructor() {
    throw new Error();
  }

  static throwableStatic() {
    throw new Error();
  }

  throwableMethod() {
    throw new Error();
  }
}

ThrowableClass.throwableStatic();

const throwableClassInstance = new ThrowableClass();
throwableClassInstance.throwableMethod();

new ThrowableClass().throwableMethod();
