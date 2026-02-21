const progressByUser = new Map();

function defaultState() {
  return {
    userId: "demo-user",
    xp: 0,
    level: 1,
    completedMissions: [],
    streakDays: 1
  };
}

function levelFromXp(xp) {
  return Math.floor(xp / 250) + 1;
}

export function getProgress(userId = "demo-user") {
  if (!progressByUser.has(userId)) {
    progressByUser.set(userId, defaultState());
  }
  return progressByUser.get(userId);
}

export function markMissionComplete({ userId = "demo-user", missionId, xpReward }) {
  const progress = getProgress(userId);
  if (!progress.completedMissions.includes(missionId)) {
    progress.completedMissions.push(missionId);
    progress.xp += xpReward;
    progress.level = levelFromXp(progress.xp);
  }
  return progress;
}

export function getLeaderboard() {
  return [
    { user: "You", xp: getProgress().xp, level: getProgress().level },
    { user: "ByteRider", xp: 1240, level: 5 },
    { user: "StackNinja", xp: 910, level: 4 },
    { user: "AlgoFox", xp: 760, level: 4 }
  ].sort((a, b) => b.xp - a.xp);
}

