const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

async function parseJson(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

export async function getMissions() {
  const response = await fetch(`${API_BASE}/api/missions`, { cache: "no-store" });
  return parseJson(response);
}

export async function getMission(id) {
  const response = await fetch(`${API_BASE}/api/missions/${id}`, { cache: "no-store" });
  return parseJson(response);
}

export async function runMission(id, payload) {
  const response = await fetch(`${API_BASE}/api/missions/${id}/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, userId: "demo-user" })
  });
  return parseJson(response);
}

export async function getProgress() {
  const response = await fetch(`${API_BASE}/api/meta/progress?userId=demo-user`, { cache: "no-store" });
  return parseJson(response);
}

export async function getLeaderboard() {
  const response = await fetch(`${API_BASE}/api/meta/leaderboard`, { cache: "no-store" });
  return parseJson(response);
}
