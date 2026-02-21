import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="container-shell">
      <section className="panel overflow-hidden p-8">
        <p className="chip w-fit">Game + Engineering Simulator</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
          Learn Coding by Solving
          <span className="block text-emerald-300">Real Engineering Problems.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Start with click-to-answer computer fundamentals, then move into real engineering simulator missions:
          debug broken auth, integrate flaky APIs, and optimize performance under pressure.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dashboard" className="btn-primary">
            Start Missions
          </Link>
          <Link href="/dashboard" className="btn-secondary">
            View Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
