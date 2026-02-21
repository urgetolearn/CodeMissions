import { Router } from "express";
import { z } from "zod";
import { getMissionById, missions } from "../data/missions.js";
import { runMissionValidation } from "../engine/validators.js";
import { getProgress, markMissionComplete } from "../store/progressStore.js";

const router = Router();

const runSchema = z.object({
  code: z.string().optional(),
  answerIndex: z.number().int().optional(),
  userId: z.string().optional()
});

function toPublicMission(mission) {
  if (mission.type === "quiz") {
    const { correctOption, ...publicMission } = mission;
    return publicMission;
  }
  return mission;
}

router.get("/", (_req, res) => {
  res.json(
    missions.map((mission) => ({
      id: mission.id,
      title: mission.title,
      slug: mission.slug,
      type: mission.type,
      track: mission.track,
      difficulty: mission.difficulty,
      description: mission.description,
      xpReward: mission.xpReward,
      successCriteria: mission.successCriteria,
      tags: mission.tags
    }))
  );
});

router.get("/:id", (req, res) => {
  const mission = getMissionById(req.params.id);
  if (!mission) {
    return res.status(404).json({ error: "Mission not found" });
  }

  return res.json(toPublicMission(mission));
});

router.post("/:id/run", async (req, res, next) => {
  try {
    const mission = getMissionById(req.params.id);
    if (!mission) {
      return res.status(404).json({ error: "Mission not found" });
    }

    const parsed = runSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
    }
    if (mission.type === "code" && !parsed.data.code) {
      return res.status(400).json({ error: "code is required for code missions" });
    }
    if (mission.type === "quiz" && !Number.isInteger(parsed.data.answerIndex)) {
      return res.status(400).json({ error: "answerIndex is required for quiz missions" });
    }

    const result = await runMissionValidation({
      mission,
      code: parsed.data.code,
      answerIndex: parsed.data.answerIndex
    });

    let progress = getProgress(parsed.data.userId);
    if (result.completed) {
      progress = markMissionComplete({
        userId: parsed.data.userId,
        missionId: mission.id,
        xpReward: mission.xpReward
      });
    }

    return res.json({
      ...result,
      xpReward: result.completed ? mission.xpReward : 0,
      progress
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
