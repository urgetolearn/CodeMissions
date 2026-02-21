"use client";

import { useMemo, useState } from "react";

const CHALLENGE = {
  description:
    "Fill in the missing condition so this function returns the index of target in a sorted array, or -1 if missing.",
  starter:
    "def binary_search(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if _____:\n            return mid\n        elif nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1",
  answer: "nums[mid] == target",
};

function scoreAttempt(code, answer) {
  if (!code || !code.includes(answer)) {
    return { passed: false, message: "Not quite. Add the exact equality check in the blank." };
  }
  return { passed: true, message: "Correct. Your condition now handles the target match case." };
}

export function BiteSizedCompiler({ title = "BiteSizedCompiler", prompt, defaultLanguage = "python" }) {
  const [code, setCode] = useState(CHALLENGE.starter);
  const [result, setResult] = useState(null);

  const status = useMemo(() => {
    if (!result) return null;
    return result.passed ? "pass" : "fail";
  }, [result]);

  const handleCheck = () => {
    setResult(scoreAttempt(code, CHALLENGE.answer));
  };

  const handleReset = () => {
    setCode(CHALLENGE.starter);
    setResult(null);
  };

  return (
    <section className="panel p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="chip w-fit">Bite-sized Lab</p>
          <h1 className="mt-2 text-2xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-slate-300">{prompt || CHALLENGE.description}</p>
        </div>
        <div className="chip">{defaultLanguage}</div>
      </div>

      <div className="mt-5 rounded-md border border-slate-800 bg-slate-950 p-4">
        <label className="mb-2 block text-xs uppercase tracking-wide text-slate-400">Editable snippet</label>
        <textarea
          className="h-[340px] w-full resize-y rounded-md border border-slate-700 bg-slate-950 p-3 font-mono text-sm text-slate-100 outline-none focus:border-emerald-700"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          spellCheck={false}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-primary" onClick={handleCheck}>
          Check Answer
        </button>
        <button type="button" className="btn-secondary text-sm" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="mt-4 rounded-md border border-slate-800 bg-slate-950/50 px-3 py-2 text-sm">
        {!result ? <p className="text-slate-400">Submit your edit to validate the snippet.</p> : null}
        {result ? (
          <p className={status === "pass" ? "text-emerald-300" : "text-rose-300"}>
            {status === "pass" ? "PASS" : "FAIL"} | {result.message}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default BiteSizedCompiler;
