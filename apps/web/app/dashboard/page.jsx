import Leaderboard from "@/components/Leaderboard";
import MissionCard from "@/components/MissionCard";
import ProgressCard from "@/components/ProgressCard";
import { getLeaderboard, getMissions, getProgress } from "@/lib/api";

export default async function DashboardPage() {
  const [missions, progress, leaderboard] = await Promise.all([getMissions(), getProgress(), getLeaderboard()]);
  const completed = new Set(progress.completedMissions || []);
  const fundamentals = missions.filter((mission) => mission.type === "quiz");
  const engineering = missions.filter((mission) => mission.type === "code");

  return (
    <main className="container-shell space-y-6">
      <section className="grid gap-5 lg:grid-cols-[1fr_0.75fr]">
        <ProgressCard progress={progress} />
        <Leaderboard leaderboard={leaderboard} />
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Fundamentals Game Arena</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {fundamentals.map((mission) => (
            <MissionCard key={mission.id} mission={mission} completed={completed.has(mission.id)} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Engineering Simulator</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {engineering.map((mission) => (
            <MissionCard key={mission.id} mission={mission} completed={completed.has(mission.id)} />
          ))}
        </div>
      </section>
    </main>
  );
}
