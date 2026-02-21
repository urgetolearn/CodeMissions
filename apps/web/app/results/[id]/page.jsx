import Link from "next/link";

export default function ResultsPage({ params, searchParams }) {
  const score = Number(searchParams.score || 0);
  const completed = searchParams.completed === "complete";

  return (
    <main className="container-shell">
      <section className="panel mx-auto max-w-2xl p-8 text-center">
        <p className={`text-sm font-semibold ${completed ? "text-emerald-300" : "text-amber-300"}`}>
          {completed ? "MISSION COMPLETE" : "MISSION ATTEMPTED"}
        </p>
        <h1 className="mt-2 text-4xl font-black">Score: {score}</h1>
        <p className="mt-3 text-slate-300">
          {completed
            ? "Great execution. You passed all validation checks and earned progression rewards."
            : "You are close. Review failing checks in the workspace and submit another run."}
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href={`/missions/${params.id}`} className="btn-primary">
            Retry Mission
          </Link>
          <Link href="/dashboard" className="btn-secondary">
            Mission Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}

