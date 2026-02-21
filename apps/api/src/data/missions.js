import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const missionsFile = path.resolve(__dirname, "../../../../shared/missions.json");

const raw = fs.readFileSync(missionsFile, "utf8");
export const missions = JSON.parse(raw);

export function getMissionById(id) {
  return missions.find((mission) => mission.id === id);
}

