import { Router } from "express";
import { getLeaderboard, getProgress } from "../store/progressStore.js";

const router = Router();

router.get("/progress", (req, res) => {
  const userId = req.query.userId ? String(req.query.userId) : "demo-user";
  return res.json(getProgress(userId));
});

router.get("/leaderboard", (_req, res) => {
  return res.json(getLeaderboard());
});

export default router;

