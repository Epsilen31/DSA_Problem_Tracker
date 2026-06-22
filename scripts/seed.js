import { randomUUID } from "crypto";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pool, { USE_POSTGRES } from "../src/db.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getPatternChecklist = (pattern) => {
  const checklists = {
    "Sliding Window": [
      "Is it subarray/substring?",
      "Is it contiguous?",
      "Fixed or variable window?",
      "Expand logic correct?",
      "Shrink logic correct?",
      "O(n) achievable?"
    ],
    "Two Pointers": [
      "Sorted or sortable?",
      "Pair/triplet target?",
      "Move left rule defined?",
      "Move right rule defined?",
      "Duplicates handling?"
    ],
    "DP 1D": [
      "State defined",
      "Transition defined",
      "Base case defined",
      "Memo vs tabulation chosen",
      "Complexity known"
    ],
    "DP 2D": [
      "State defined",
      "Transition defined",
      "Base case defined",
      "Memo vs tabulation chosen",
      "Complexity known"
    ],
    BFS: [
      "Graph vs grid identified",
      "BFS for shortest path",
      "Visited tracking",
      "Boundary checks / adjacency correct"
    ],
    DFS: [
      "Graph vs grid identified",
      "DFS for components",
      "Visited tracking",
      "Boundary checks / adjacency correct"
    ],
    Backtracking: [
      "Choices defined",
      "Base case correct",
      "Choose-explore-unchoose",
      "Pruning used (if possible)",
      "Duplicate control (if required)"
    ]
  };

  const items = checklists[pattern] || [
    "Pattern identified in 30 seconds",
    "Brute force idea written",
    "Optimized approach chosen",
    "Edge cases considered",
    "Complexity known",
    "Passed tests"
  ];

  return items.reduce((acc, item) => {
    acc[item] = false;
    return acc;
  }, {});
};

const getSolutionChecklist = () => {
  const items = [
    "Identified pattern quickly",
    "Wrote brute-force idea",
    "Optimized correctly",
    "Handled edge cases",
    "Clean code without reference",
    "Passed all tests"
  ];
  return items.reduce((acc, item) => {
    acc[item] = false;
    return acc;
  }, {});
};

const loadSchema = async () => {
  const schemaFile = USE_POSTGRES ? "schema.postgres.sql" : "schema.sql";
  const schemaPath = path.join(__dirname, "..", "sql", schemaFile);
  const schemaSql = fs.readFileSync(schemaPath, "utf-8");
  
  if (USE_POSTGRES) {
    await pool.query(schemaSql);
  } else {
    await pool.query(schemaSql);
  }
};

const seed = async () => {
  await loadSchema();

  let rows;
  if (USE_POSTGRES) {
    const result = await pool.query("SELECT COUNT(*) as count FROM problems");
    rows = result.rows;
  } else {
    [rows] = await pool.query("SELECT COUNT(*) as count FROM problems");
  }
  
  if (rows[0].count > 0) {
    console.log("Problems table already has data. Skipping seed.");
    process.exit(0);
  }

  const dataPath = path.join(__dirname, "..", "seed", "problemBank.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

  const now = Date.now();
  const values = data.map((entry, index) => {
    const createdAt = now - index * 1000;
    const checklists = {
      patternChecklist: getPatternChecklist(entry.pattern),
      solutionChecklist: getSolutionChecklist()
    };
    return [
      randomUUID(),
      entry.problemName,
      entry.pattern,
      entry.difficulty,
      "Not Started",
      "No",
      "Low",
      null,
      null,
      entry.link,
      JSON.stringify(checklists),
      "",
      createdAt,
      createdAt
    ];
  });

  if (USE_POSTGRES) {
    // PostgreSQL: Insert one by one or use batch insert
    for (const value of values) {
      await pool.query(
        `INSERT INTO problems
          (id, problem_name, pattern, difficulty, status, revision, confidence, last_solved, next_revision, link, checklists, notes, created_at, updated_at)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
        value
      );
    }
  } else {
    // MySQL: Bulk insert
    const placeholders = values.map(() => "(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").join(", ");
    const flatValues = values.flat();
    await pool.query(
      `INSERT INTO problems
        (id, problem_name, pattern, difficulty, status, revision, confidence, last_solved, next_revision, link, checklists, notes, created_at, updated_at)
        VALUES ${placeholders}`,
      flatValues
    );
  }

  console.log(`Seeded ${values.length} problems.`);
  process.exit(0);
};

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
