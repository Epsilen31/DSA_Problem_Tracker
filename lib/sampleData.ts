import { Problem } from "./types";
import { getPatternChecklist, getSolutionChecklist } from "./checklists";
import { computeNextRevision } from "./date";

export function getSampleProblems(): Problem[] {
  const now = Date.now();
  const today = new Date().toISOString().split("T")[0];
  const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  const fiveDaysAgo = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

  const samples: Omit<Problem, "id" | "createdAt" | "updatedAt" | "nextRevision">[] = [
    {
      problemName: "Two Sum",
      pattern: "Two Pointers",
      difficulty: "Easy",
      status: "Solved Without Help",
      revision: "No",
      confidence: "High",
      lastSolved: today,
      link: "https://leetcode.com/problems/two-sum/",
      checklists: {
        patternChecklist: getPatternChecklist("Two Pointers"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "Classic problem. Use hash map for O(n) solution.",
    },
    {
      problemName: "Longest Substring Without Repeating Characters",
      pattern: "Sliding Window",
      difficulty: "Medium",
      status: "Solved",
      revision: "Revisit in 2 days",
      confidence: "Medium",
      lastSolved: twoDaysAgo,
      link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
      checklists: {
        patternChecklist: getPatternChecklist("Sliding Window"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "Variable window with hash set.",
    },
    {
      problemName: "Climbing Stairs",
      pattern: "DP 1D",
      difficulty: "Easy",
      status: "Solved Without Help",
      revision: "Revisit in 7 days",
      confidence: "High",
      lastSolved: sevenDaysAgo,
      link: "https://leetcode.com/problems/climbing-stairs/",
      checklists: {
        patternChecklist: getPatternChecklist("DP 1D"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "Fibonacci pattern. Can optimize space to O(1).",
    },
    {
      problemName: "Binary Tree Level Order Traversal",
      pattern: "BFS",
      difficulty: "Medium",
      status: "Attempted",
      revision: "Weak Pattern",
      confidence: "Low",
      lastSolved: null,
      link: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
      checklists: {
        patternChecklist: getPatternChecklist("BFS"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "Need to practice BFS more.",
    },
    {
      problemName: "Merge Intervals",
      pattern: "Merge Intervals",
      difficulty: "Medium",
      status: "Solved",
      revision: "Revisit in 2 days",
      confidence: "Medium",
      lastSolved: fiveDaysAgo,
      link: "https://leetcode.com/problems/merge-intervals/",
      checklists: {
        patternChecklist: getPatternChecklist("Merge Intervals"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "Sort first, then merge overlapping intervals.",
    },
    {
      problemName: "Valid Parentheses",
      pattern: "Stack / Queue",
      difficulty: "Easy",
      status: "Solved Without Help",
      revision: "No",
      confidence: "High",
      lastSolved: today,
      link: "https://leetcode.com/problems/valid-parentheses/",
      checklists: {
        patternChecklist: getPatternChecklist("Stack / Queue"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "Stack-based matching.",
    },
    {
      problemName: "Course Schedule",
      pattern: "Topological Sort",
      difficulty: "Medium",
      status: "Not Started",
      revision: "No",
      confidence: "Low",
      lastSolved: null,
      link: "https://leetcode.com/problems/course-schedule/",
      checklists: {
        patternChecklist: getPatternChecklist("Topological Sort"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "",
    },
    {
      problemName: "Maximum Subarray",
      pattern: "Kadane",
      difficulty: "Medium",
      status: "Solved",
      revision: "Revisit in 7 days",
      confidence: "High",
      lastSolved: fiveDaysAgo,
      link: "https://leetcode.com/problems/maximum-subarray/",
      checklists: {
        patternChecklist: getPatternChecklist("Kadane"),
        solutionChecklist: getSolutionChecklist(),
      },
      notes: "Kadane's algorithm - keep track of current and max sum.",
    },
  ];

  return samples.map((s, i) => ({
    ...s,
    id: `sample-${i + 1}`,
    nextRevision: computeNextRevision(s.revision, s.lastSolved),
    createdAt: now - (8 - i) * 1000,
    updatedAt: now - (8 - i) * 1000,
  }));
}
