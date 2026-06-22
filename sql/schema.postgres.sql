CREATE TABLE IF NOT EXISTS problems (
  id VARCHAR(36) PRIMARY KEY,
  problem_name VARCHAR(255) NOT NULL,
  pattern VARCHAR(64) NOT NULL,
  difficulty VARCHAR(16) NOT NULL,
  status VARCHAR(32) NOT NULL,
  revision VARCHAR(32) NOT NULL,
  confidence VARCHAR(16) NOT NULL,
  last_solved DATE,
  next_revision DATE,
  link TEXT NOT NULL,
  checklists JSONB NOT NULL,
  notes TEXT NOT NULL,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pattern ON problems (pattern);
CREATE INDEX IF NOT EXISTS idx_difficulty ON problems (difficulty);
CREATE INDEX IF NOT EXISTS idx_status ON problems (status);
