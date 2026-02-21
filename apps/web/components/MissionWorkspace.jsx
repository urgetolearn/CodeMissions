"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { runMission } from "@/lib/api";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

export default function MissionWorkspace({ mission }) {
  const [code, setCode] = useState(mission.starterCode);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [showSolution, setShowSolution] = useState(false);

  const completionState = useMemo(() => {
    if (!result) return null;
    return result.completed ? "complete" : "incomplete";
  }, [result]);

  const handleRun = async () => {
    setRunning(true);
    setError("");
    try {
      const data = await runMission(mission.id, { code });
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not run tests.");
    } finally {
      setRunning(false);
    }
  };

  return (
    <main className="container-shell space-y-6">
      <section className="panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold">{mission.title}</h1>
            <p className="mt-1 text-sm text-slate-300">{mission.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="chip">{mission.difficulty}</span>
            <span className="chip">{mission.xpReward} XP</span>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="panel overflow-hidden">
          <div className="border-b border-slate-800 px-4 py-3 text-xs text-slate-400">mission.js</div>
          <MonacoEditor
            height="500px"
            defaultLanguage="javascript"
            value={code}
            theme="vs-dark"
            onChange={(val) => setCode(val || "")}
            options={{ minimap: { enabled: false }, fontSize: 14 }}
          />
          <div className="flex items-center justify-between border-t border-slate-800 p-4">
            <div className="flex items-center gap-2">
              <button type="button" className="btn-primary" onClick={handleRun} disabled={running}>
                {running ? "Running tests..." : "Run Code"}
              </button>
              <button type="button" className="btn-secondary text-sm" onClick={() => setShowSolution((v) => !v)}>
                {showSolution ? "Hide Solution" : "Show Solution"}
              </button>
            </div>
            <Link href="/dashboard" className="btn-secondary text-sm">
              Back to Missions
            </Link>
          </div>
        </div>

        <aside className="space-y-5">
          <section className="panel p-5">
            <h3 className="font-semibold">Success Criteria</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {mission.successCriteria.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </section>

          {showSolution ? (
            <section className="panel p-5">
              <h3 className="font-semibold">Reference Solution</h3>
              <pre className="mt-3 overflow-x-auto rounded-md border border-slate-800 bg-slate-950 p-3 text-xs text-slate-300">
                <code>{mission.solutionCode || "No solution available yet for this mission."}</code>
              </pre>
            </section>
          ) : null}

          <section className="panel p-5">
            <h3 className="font-semibold">Test Output</h3>
            {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
            {!result ? <p className="mt-3 text-sm text-slate-400">Run tests to evaluate your solution.</p> : null}
            {result ? (
              <div className="mt-3 space-y-2">
                <p className={`text-sm font-semibold ${result.completed ? "text-emerald-300" : "text-amber-300"}`}>
                  {result.completed ? "Mission Complete" : "Mission In Progress"}
                </p>
                <p className="text-xs text-slate-400">
                  Score: {result.score} | XP gained: {result.xpReward}
                </p>
                {result.checks.map((check) => (
                  <div
                    key={check.name}
                    className={`rounded-md border px-3 py-2 text-xs ${
                      check.passed ? "border-emerald-900 text-emerald-200" : "border-rose-900 text-rose-200"
                    }`}
                  >
                    {check.passed ? "PASS" : "FAIL"} | {check.name}
                  </div>
                ))}
                {result.metrics?.baselineMs ? (
                  <div className="rounded-md border border-slate-800 px-3 py-2 text-xs text-slate-300">
                    Runtime: {result.metrics.optimizedMs}ms (baseline {result.metrics.baselineMs}ms,{" "}
                    {result.metrics.improvementPercent}% faster)
                  </div>
                ) : null}
                <p className="text-xs text-slate-400">{result.feedback}</p>
                <Link
                  href={`/results/${mission.id}?score=${result.score}&completed=${completionState || ""}`}
                  className="btn-secondary mt-2 inline-block text-sm"
                >
                  Open Results Screen
                </Link>
              </div>
            ) : null}
          </section>
        </aside>
      </section>
    </main>
  );
}

