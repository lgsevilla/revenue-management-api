import express from "express";
import cors from "cors";
import { config, weeks, lastYearActuals } from "./data";
import { enrichWeek, isSunday, latestSundayISO } from "./utils"
import { WeekRow } from "./models";

import { users, requireUser } from "./auth";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "revenue-management-api" });
});

app.use((req, res, next) => {
  const username = req.header("x-user")?.toLowerCase();

  if (!username) {
    return res.status(401).json({ error: "Missing x-user header" });
  }

  const user = users[username];

  if (!user) {
    return res.status(403).json({ error: "Invalid user" });
  }

  req.user = user;
  next();
});

app.get("/config", (req, res) => {
  const user = requireUser(req);

  if (user.role === "admin") {
    return res.json(config);
  }

  res.json({
    market: user.market,
    region: user.region,
    targetFte: config.targetFte
  });
});

app.get("/kpis", (req, res) => {
  requireUser(req);
  res.json({ currentWeekEnding: latestSundayISO() });
});

app.get("/weeks", (req, res) => {
  const user = requireUser(req);

  const all = weeks.map(enrichWeek);

  if (user.role === "admin") {
    return res.json(all);
  }

  const filtered = all.filter(
    w => w.market === user.market && w.region === user.region
  );

  res.json(filtered);
});

app.get("/weeks/last-year", (req, res) => {
  requireUser(req);
  res.json(lastYearActuals);
});

app.post("/weeks", (req, res) => {
  const row = req.body;

  if (!row.weekEnding || !isSunday(row.weekEnding)) {
    return res.status(400).json({ error: "weekEnding must be a Sunday (YYYY-MM-DD)" });
  }

  const exists = weeks.find(w => w.weekEnding === row.weekEnding);
  if (exists) {
    return res.status(409).json({ error: "Week already exists" });
  }

  row.openOrders = row.openOrders ?? 0;
  weeks.push(row);

  res.status(201).json(enrichWeek(row));
});

app.put("/weeks/:weekEnding", (req, res) => {
  const { weekEnding } = req.params;
  const update = req.body;

  const existing = weeks.find(w => w.weekEnding === weekEnding);
  if (!existing) {
    return res.status(404).json({ error: "Week not found" });
  }

  const updated: WeekRow = {
    ...existing,
    ...update,
    weekEnding
  };

  const idx = weeks.findIndex(w => w.weekEnding === weekEnding);
  weeks[idx] = updated;

  res.json(enrichWeek(updated));
});

app.delete("/weeks/:weekEnding", (req, res) => {
  const index = weeks.findIndex(w => w.weekEnding === req.params.weekEnding);
  if (index === -1) {
    return res.status(404).json({ error: "Week not found" });
  }

  weeks.splice(index, 1);
  res.status(204).send();
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});