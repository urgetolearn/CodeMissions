export default function ProgressCard({ progress }) {
  const currentLevelXp = ((progress.level - 1) * 250);
  const nextLevelXp = progress.level * 250;
  const pct = Math.min(100, Math.round(((progress.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100));

  return (
    <section className="panel p-5">
      <h3 className="text-lg font-semibold">Pilot Stats</h3>
      <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-lg border border-slate-800 p-3">
          <p className="text-slate-400">Level</p>
          <p className="mt-1 text-xl font-bold">{progress.level}</p>
        </div>
        <div className="rounded-lg border border-slate-800 p-3">
          <p className="text-slate-400">XP</p>
          <p className="mt-1 text-xl font-bold">{progress.xp}</p>
        </div>
        <div className="rounded-lg border border-slate-800 p-3">
          <p className="text-slate-400">Streak</p>
          <p className="mt-1 text-xl font-bold">{progress.streakDays}d</p>
        </div>
      </div>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-slate-400">
          <span>Level progress</span>
          <span>{pct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded bg-slate-900">
          <div className="h-2 rounded bg-emerald-300" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </section>
  );
}

