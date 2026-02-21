"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { runMission } from "@/lib/api";

export default function QuizMissionWorkspace({ mission }) {
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");

  const completionState = useMemo(() => {
    if (!result) return null;
    return result.completed ? "complete" : "incomplete";
  }, [result]);

  const handleSubmit = async () => {
    setRunning(true);
    setError("");
    try {
      const data = await runMission(mission.id, { answerIndex: selected });
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not submit answer.");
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
            <span className="chip">{mission.track}</span>
            <span className="chip">{mission.xpReward} XP</span>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="panel p-6">
          <p className="text-xs uppercase tracking-wide text-slate-400">Question</p>
          <h2 className="mt-2 text-2xl font-bold">{mission.question}</h2>
          <div className="mt-6 space-y-3">
            {mission.options.map((option, index) => (
              <button
                key={`${mission.id}-${index}`}
                type="button"
                onClick={() => setSelected(index)}
                className={`w-full rounded-md border px-4 py-3 text-left text-sm transition ${
                  selected === index
                    ? "border-emerald-600 bg-emerald-950/40 text-emerald-100"
                    : "border-slate-800 bg-slate-950/50 text-slate-200 hover:border-slate-600"
                }`}
              >
                {index + 1}. {option}
              </button>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-2">
            <button type="button" className="btn-primary" disabled={running || selected === null} onClick={handleSubmit}>
              {running ? "Checking..." : "Submit Answer"}
            </button>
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
          <section className="panel p-5">
            <h3 className="font-semibold">Mission Feedback</h3>
            {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
            {!result ? <p className="mt-3 text-sm text-slate-400">Choose an option and submit to continue.</p> : null}
            {result ? (
              <div className="mt-3 space-y-2">
                <p className={`text-sm font-semibold ${result.completed ? "text-emerald-300" : "text-amber-300"}`}>
                  {result.completed ? "Correct" : "Try Again"}
                </p>
                <p className="text-xs text-slate-400">
                  Score: {result.score} | XP gained: {result.xpReward}
                </p>
                <p className="text-xs text-slate-300">{result.feedback}</p>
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

