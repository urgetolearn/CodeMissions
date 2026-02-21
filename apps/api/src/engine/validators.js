import { executeUserModule, measureMs } from "./sandbox.js";

function passRate(results) {
  const passed = results.filter((r) => r.passed).length;
  return { passed, total: results.length, percent: Math.round((passed / results.length) * 100) };
}

function buildResult(missionId, checks, metrics = {}) {
  const summary = passRate(checks);
  const completed = summary.passed === summary.total;
  const score = completed ? 100 : Math.max(40, summary.percent);
  const feedback = completed
    ? "Excellent work. Mission complete."
    : "Some checks are still failing. Review edge cases and try again.";

  return {
    missionId,
    completed,
    score,
    feedback,
    checks,
    metrics
  };
}

function validateDebugBrokenLogin(code) {
  const mod = executeUserModule(code);
  const fn = mod.validateLogin;

  if (typeof fn !== "function") {
    return buildResult("debug-broken-login", [
      { name: "Exports validateLogin()", passed: false, message: "Expected module.exports.validateLogin" }
    ]);
  }

  const dbUser = { email: "dev@codemissions.dev", password: "securepass" };
  const checks = [
    {
      name: "Accept valid credentials",
      passed: fn("dev@codemissions.dev", "securepass", dbUser) === true,
      message: "Valid credentials should return true."
    },
    {
      name: "Reject short passwords",
      passed: fn("dev@codemissions.dev", "123", dbUser) === false,
      message: "Short passwords must return false."
    },
    {
      name: "Reject wrong password",
      passed: fn("dev@codemissions.dev", "wrongpass", dbUser) === false,
      message: "Wrong password must return false."
    }
  ];

  return buildResult("debug-broken-login", checks);
}

function validateApiIntegration(code) {
  const mod = executeUserModule(code);
  const fn = mod.loadUsers;

  if (typeof fn !== "function") {
    return buildResult("api-integration", [
      { name: "Exports loadUsers()", passed: false, message: "Expected module.exports.loadUsers" }
    ]);
  }

  const apiOk = {
    async get(path) {
      if (path !== "/users") throw new Error("Wrong path");
      return { data: { users: [{ id: 1, name: "sam" }, { id: 2, name: "lee" }] } };
    }
  };
  const apiBadPayload = {
    async get() {
      return { data: { users: null } };
    }
  };
  const apiFail = {
    async get() {
      throw new Error("network");
    }
  };

  return Promise.allSettled([fn(apiOk), fn(apiBadPayload), fn(apiFail)]).then((results) => {
    const [ok, badPayload, fail] = results;
    const checks = [
      {
        name: "Transforms valid API data",
        passed:
          ok.status === "fulfilled" &&
          Array.isArray(ok.value) &&
          ok.value[0]?.displayName === "SAM" &&
          ok.value.length === 2,
        message: "Should map users to { id, displayName } with uppercase names."
      },
      {
        name: "Handles invalid payload",
        passed: badPayload.status === "fulfilled" && Array.isArray(badPayload.value),
        message: "When users is not an array, return a safe fallback array."
      },
      {
        name: "Handles API errors",
        passed: fail.status === "fulfilled" && Array.isArray(fail.value),
        message: "Catch API errors and return a safe fallback array."
      }
    ];

    return buildResult("api-integration", checks);
  });
}

function uniqueBaseline(ids) {
  const result = [];
  for (let i = 0; i < ids.length; i++) {
    let seen = false;
    for (let j = 0; j < result.length; j++) {
      if (result[j] === ids[i]) {
        seen = true;
        break;
      }
    }
    if (!seen) result.push(ids[i]);
  }
  return result;
}

function validatePerformanceOptimization(code) {
  const mod = executeUserModule(code);
  const fn = mod.uniqueIds;

  if (typeof fn !== "function") {
    return buildResult("performance-optimization", [
      { name: "Exports uniqueIds()", passed: false, message: "Expected module.exports.uniqueIds" }
    ]);
  }

  const dataset = Array.from({ length: 20000 }, (_, i) => i % 1800);

  const baseline = measureMs(() => uniqueBaseline(dataset));
  const optimized = measureMs(() => fn(dataset));

  const checks = [
    {
      name: "Maintains correctness",
      passed:
        Array.isArray(optimized.value) &&
        optimized.value.length === 1800 &&
        optimized.value[0] === 0 &&
        optimized.value[1799] === 1799,
      message: "Output should contain unique ids in original order."
    },
    {
      name: "Beats baseline",
      passed: optimized.ms < baseline.ms * 0.65,
      message: "Optimized version should be at least 35% faster than baseline."
    },
    {
      name: "Completes under threshold",
      passed: optimized.ms < 50,
      message: "Execution should complete under 50ms for test dataset."
    }
  ];

  return buildResult("performance-optimization", checks, {
    baselineMs: baseline.ms,
    optimizedMs: optimized.ms,
    improvementPercent: +(((baseline.ms - optimized.ms) / baseline.ms) * 100).toFixed(1)
  });
}

function validateDebugCartTotal(code) {
  const mod = executeUserModule(code);
  const fn = mod.calculateTotal;

  if (typeof fn !== "function") {
    return buildResult("debug-cart-total", [
      { name: "Exports calculateTotal()", passed: false, message: "Expected module.exports.calculateTotal" }
    ]);
  }

  const checks = [
    {
      name: "Uses quantity in subtotal",
      passed:
        fn(
          [
            { price: 10, quantity: 2 },
            { price: 5, quantity: 3 }
          ],
          0
        ) === 35,
      message: "Subtotal should multiply each item by quantity."
    },
    {
      name: "Applies tax as percentage",
      passed: fn([{ price: 10, quantity: 2 }], 0.1) === 22,
      message: "Tax should be applied as subtotal * (1 + taxRate)."
    },
    {
      name: "Handles empty cart",
      passed: fn([], 0.1) === 0,
      message: "Empty cart should return 0."
    }
  ];

  return buildResult("debug-cart-total", checks);
}

function validateQuizMission(mission, answerIndex) {
  const selected = Number(answerIndex);
  const checks = [
    {
      name: "Correct answer selected",
      passed: Number.isInteger(selected) && selected === mission.correctOption,
      message: Number.isInteger(selected)
        ? `Correct answer is option ${mission.correctOption + 1}.`
        : "Select an option before submitting."
    }
  ];

  const result = buildResult(mission.id, checks);
  return {
    ...result,
    feedback: result.completed ? mission.explanation : `Not quite. ${mission.explanation}`
  };
}

export async function runMissionValidation({ mission, code, answerIndex }) {
  try {
    if (mission.type === "quiz") {
      return validateQuizMission(mission, answerIndex);
    }
    if (mission.id === "debug-broken-login") {
      return validateDebugBrokenLogin(code);
    }
    if (mission.id === "debug-cart-total") {
      return validateDebugCartTotal(code);
    }
    if (mission.id === "api-integration") {
      return validateApiIntegration(code);
    }
    if (mission.id === "performance-optimization") {
      return validatePerformanceOptimization(code);
    }
    throw new Error(`No validator configured for mission "${mission.id}"`);
  } catch (error) {
    return {
      missionId: mission.id,
      completed: false,
      score: 0,
      feedback: "Code execution failed. Fix syntax/runtime issues and rerun.",
      checks: [
        {
          name: "Compile and execute",
          passed: false,
          message: String(error.message || error)
        }
      ],
      metrics: {}
    };
  }
}
