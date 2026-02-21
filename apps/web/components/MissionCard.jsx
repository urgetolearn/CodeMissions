import Link from "next/link";

const difficultyClass = {
  Beginner: "text-cyan-300",
  Easy: "text-emerald-300",
  Medium: "text-amber-300",
  Hard: "text-rose-300"
};

export default function MissionCard({ mission, completed }) {
  return (
    <article className="panel p-5">
      <div className="flex items-center justify-between">
        <span className={`text-sm font-semibold ${difficultyClass[mission.difficulty] || "text-slate-300"}`}>
          {mission.difficulty}
        </span>
        <div className="flex gap-2">
          <span className="chip">{mission.type === "quiz" ? "Quiz Game" : "Code Mission"}</span>
          <span className="chip">{mission.xpReward} XP</span>
        </div>
      </div>
      <h3 className="mt-3 text-xl font-bold">{mission.title}</h3>
      <p className="mt-2 text-sm text-slate-300">{mission.description}</p>
      <p className="mt-2 text-xs text-slate-400">{mission.track}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className={`text-xs ${completed ? "text-emerald-300" : "text-slate-400"}`}>
          {completed ? "Completed" : "Not started"}
        </span>
        <Link href={`/missions/${mission.id}`} className="btn-primary text-sm">
          Launch Mission
        </Link>
      </div>
    </article>
  );
}
