import cors from "cors";
import { randomUUID } from "crypto";
import express from "express";
import pool from "./db.js";

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || "*"
}));
app.use(express.json({ limit: "1mb" }));

const emptyChecklists = () => ({
  patternChecklist: {},
  solutionChecklist: {}
});

const normalizeChecklists = (value) => {
  if (!value) return emptyChecklists();
  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return emptyChecklists();
    }
  }
  return value;
};

const toProblem = (row) => ({
  id: row.id,
  problemName: row.problem_name,
  pattern: row.pattern,
  difficulty: row.difficulty,
  status: row.status,
  revision: row.revision,
  confidence: row.confidence,
  lastSolved: row.last_solved,
  nextRevision: row.next_revision,
  link: row.link,
  checklists: normalizeChecklists(row.checklists),
  notes: row.notes,
  createdAt: Number(row.created_at),
  updatedAt: Number(row.updated_at)
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/problems", async (_req, res) => {
  try {
    let rows;
    if (USE_POSTGRES) {
      const result = await pool.query("SELECT * FROM problems ORDER BY created_at DESC");
      rows = result.rows;
    } else {
      [rows] = await pool.query("SELECT * FROM problems ORDER BY created_at DESC");
    }
    res.json(rows.map(toProblem));
  } catch (error) {
    res.status(500).json({ error: "Failed to load problems" });
  }
});

app.post("/api/problems", async (req, res) => {
  try {
    const payload = req.body || {};
    if (!payload.problemName || typeof payload.problemName !== "string") {
      return res.status(400).json({ error: "problemName is required" });
    }

    const createdAt = Date.now();
    const newProblem = {
      id: randomUUID(),
      problemName: payload.problemName,
      pattern: payload.pattern || "Two Pointers",
      difficulty: payload.difficulty || "Medium",
      status: payload.status || "Not Started",
      revision: payload.revision || "No",
      confidence: payload.confidence || "Low",
      lastSolved: payload.lastSolved ?? null,
      nextRevision: payload.nextRevision ?? null,
      link: payload.link || "",
      checklists: payload.checklists || emptyChecklists(),
      notes: payload.notes || "",
      createdAt,
      updatedAt: createdAt
    };

    if (USE_POSTGRES) {
      await pool.query(
        `INSERT INTO problems
          (id, problem_name, pattern, difficulty, status, revision, confidence, last_solved, next_revision, link, checklists, notes, created_at, updated_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
        [
          newProblem.id,
          newProblem.problemName,
          newProblem.pattern,
          newProblem.difficulty,
          newProblem.status,
          newProblem.revision,
          newProblem.confidence,
          newProblem.lastSolved,
          newProblem.nextRevision,
          newProblem.link,
          JSON.stringify(newProblem.checklists),
          newProblem.notes,
          newProblem.createdAt,
          newProblem.updatedAt
        ]
      );
    } else {
      await pool.query(
        `INSERT INTO problems
          (id, problem_name, pattern, difficulty, status, revision, confidence, last_solved, next_revision, link, checklists, notes, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newProblem.id,
          newProblem.problemName,
          newProblem.pattern,
          newProblem.difficulty,
          newProblem.status,
          newProblem.revision,
          newProblem.confidence,
          newProblem.lastSolved,
          newProblem.nextRevision,
          newProblem.link,
          JSON.stringify(newProblem.checklists),
          newProblem.notes,
          newProblem.createdAt,
          newProblem.updatedAt
        ]
      );
    }

    res.status(201).json(newProblem);
  } catch (error) {
    res.status(500).json({ error: "Failed to create problem" });
  }
});

app.put("/api/problems/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const payload = req.body || {};

    const updates = [];
    const values = [];

    const setField = (column, value) => {
      updates.push(USE_POSTGRES ? `${column} = $${values.length + 1}` : `${column} = ?`);
      values.push(value);
    };

    if (Object.prototype.hasOwnProperty.call(payload, "problemName")) {
      setField("problem_name", payload.problemName);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "pattern")) {
      setField("pattern", payload.pattern);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "difficulty")) {
      setField("difficulty", payload.difficulty);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "status")) {
      setField("status", payload.status);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "revision")) {
      setField("revision", payload.revision);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "confidence")) {
      setField("confidence", payload.confidence);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "lastSolved")) {
      setField("last_solved", payload.lastSolved);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "nextRevision")) {
      setField("next_revision", payload.nextRevision);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "link")) {
      setField("link", payload.link);
    }
    if (Object.prototype.hasOwnProperty.call(payload, "checklists")) {
      setField("checklists", JSON.stringify(payload.checklists || emptyChecklists()));
    }
    if (Object.prototype.hasOwnProperty.call(payload, "notes")) {
      setField("notes", payload.notes || "");
    }

    const updatedAt = Date.now();
    setField("updated_at", updatedAt);

    if (updates.length === 1) {
      return res.status(400).json({ error: "No updates provided" });
    }

    values.push(id);
    const whereClause = USE_POSTGRES ? `$${values.length}` : "?";
    await pool.query(
      `UPDATE problems SET ${updates.join(", ")} WHERE id = ${whereClause}`,
      values
    );

    let rows;
    if (USE_POSTGRES) {
      const result = await pool.query("SELECT * FROM problems WHERE id = $1", [id]);
      rows = result.rows;
    } else {
      [rows] = await pool.query("SELECT * FROM problems WHERE id = ?", [id]);
    }

    if (!rows.length) {
      return res.status(404).json({ error: "Problem not found" });
    }

    res.json(toProblem(rows[0]));
  } catch (error) {
    res.status(500).json({ error: "Failed to update problem" });
  }
});

app.delete("/api/problems/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let result;
    
    if (USE_POSTGRES) {
      result = await pool.query("DELETE FROM problems WHERE id = $1", [id]);
      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Problem not found" });
      }
    } else {
      [result] = await pool.query("DELETE FROM problems WHERE id = ?", [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Problem not found" });
      }
    }

    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete problem" });
  }
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
