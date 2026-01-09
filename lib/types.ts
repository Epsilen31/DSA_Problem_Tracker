export type Difficulty = "Easy" | "Medium" | "Hard";
export type Status = "Not Started" | "Attempted" | "Solved" | "Solved Without Help";
export type Revision = "No" | "Revisit in 2 days" | "Revisit in 7 days" | "Weak Pattern";
export type Confidence = "Low" | "Medium" | "High";

export const PATTERNS = [
  "Counting",
  "Prefix Sum",
  "Two Pointers",
  "Sliding Window",
  "Sliding Window + Hash",
  "Binary Search",
  "Kadane",
  "Monotonic Stack",
  "Stack / Queue",
  "Linked List",
  "Fast & Slow Pointers",
  "Recursion",
  "Backtracking",
  "Merge Intervals",
  "DFS",
  "BFS",
  "Topological Sort",
  "Union Find",
  "Heap",
  "Trie",
  "DP 1D",
  "DP 2D",
  "Segment Tree",
  "Weighted Graph",
] as const;

export type Pattern = typeof PATTERNS[number];

export interface Problem {
  id: string;
  problemName: string;
  pattern: Pattern;
  difficulty: Difficulty;
  status: Status;
  revision: Revision;
  confidence: Confidence;
  lastSolved: string | null;
  nextRevision: string | null;
  link: string;
  checklists: {
    patternChecklist: Record<string, boolean>;
    solutionChecklist: Record<string, boolean>;
  };
  notes: string;
  createdAt: number;
  updatedAt: number;
}
