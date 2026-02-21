export default function Leaderboard({ leaderboard }) {
  return (
    <section className="panel p-5">
      <h3 className="text-lg font-semibold">Leaderboard</h3>
      <div className="mt-3 space-y-2">
        {leaderboard.map((entry, idx) => (
          <div
            key={`${entry.user}-${idx}`}
            className="flex items-center justify-between rounded-md border border-slate-800 px-3 py-2 text-sm"
          >
            <span className="text-slate-200">
              #{idx + 1} {entry.user}
            </span>
            <span className="text-slate-400">
              L{entry.level} · {entry.xp} XP
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

