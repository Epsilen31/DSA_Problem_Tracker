CREATE TABLE IF NOT EXISTS problems (
  id VARCHAR(36) PRIMARY KEY,
  problem_name VARCHAR(255) NOT NULL,
  pattern VARCHAR(64) NOT NULL,
  difficulty VARCHAR(16) NOT NULL,
  status VARCHAR(32) NOT NULL,
  revision VARCHAR(32) NOT NULL,
  confidence VARCHAR(16) NOT NULL,
  last_solved DATE NULL,
  next_revision DATE NULL,
  link TEXT NOT NULL,
  checklists JSON NOT NULL,
  notes TEXT NOT NULL,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL,
  INDEX idx_pattern (pattern),
  INDEX idx_difficulty (difficulty),
  INDEX idx_status (status)
);
