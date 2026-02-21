import vm from "node:vm";
import { performance } from "node:perf_hooks";

export function executeUserModule(code) {
  const context = {
    module: { exports: {} },
    exports: {},
    console
  };

  vm.createContext(context);
  const script = new vm.Script(code);
  script.runInContext(context, { timeout: 1000 });
  return context.module.exports;
}

export function measureMs(fn) {
  const start = performance.now();
  const value = fn();
  const end = performance.now();
  return { value, ms: +(end - start).toFixed(2) };
}
