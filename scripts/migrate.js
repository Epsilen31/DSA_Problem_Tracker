import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pool, { USE_POSTGRES } from "../src/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrate = async () => {
  try {
    const schemaFile = USE_POSTGRES ? "schema.postgres.sql" : "schema.sql";
    const schemaPath = path.join(__dirname, "..", "sql", schemaFile);
    const schema = fs.readFileSync(schemaPath, "utf-8");
    
    console.log(`📋 Running schema from ${schemaFile}...`);
    
    if (USE_POSTGRES) {
      await pool.query(schema);
    } else {
      // For MySQL, split by semicolons and run each statement
      const statements = schema
        .split(";")
        .map(s => s.trim())
        .filter(s => s.length > 0);
      
      for (const statement of statements) {
        await pool.query(statement);
      }
    }
    
    console.log("✅ Schema created successfully!");
    console.log(`🗄️  Database: ${USE_POSTGRES ? "PostgreSQL" : "MySQL"}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Migration failed:", error.message);
    process.exit(1);
  }
};

migrate();
