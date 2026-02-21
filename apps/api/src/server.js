import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import missionRoutes from "./routes/missions.js";
import metaRoutes from "./routes/meta.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({ origin: process.env.WEB_ORIGIN || "http://localhost:3000" }));
app.use(express.json({ limit: "200kb" }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "codemissions-api" });
});

app.use("/api/missions", missionRoutes);
app.use("/api/meta", metaRoutes);

app.use((err, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`CodeMissions API running on http://localhost:${PORT}`);
});

