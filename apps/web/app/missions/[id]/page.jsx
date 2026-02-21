import { notFound } from "next/navigation";
import MissionWorkspace from "@/components/MissionWorkspace";
import QuizMissionWorkspace from "@/components/QuizMissionWorkspace";
import { getMission } from "@/lib/api";

export default async function MissionPage({ params }) {
  try {
    const mission = await getMission(params.id);
    if (mission.type === "quiz") {
      return <QuizMissionWorkspace mission={mission} />;
    }
    return <MissionWorkspace mission={mission} />;
  } catch {
    notFound();
  }
}
