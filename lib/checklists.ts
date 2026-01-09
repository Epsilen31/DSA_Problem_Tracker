import { Pattern } from "./types";

export function getPatternChecklist(pattern: Pattern): Record<string, boolean> {
  const checklists: Record<string, string[]> = {
    "Sliding Window": [
      "Is it subarray/substring?",
      "Is it contiguous?",
      "Fixed or variable window?",
      "Expand logic correct?",
      "Shrink logic correct?",
      "O(n) achievable?",
    ],
    "Two Pointers": [
      "Sorted or sortable?",
      "Pair/triplet target?",
      "Move left rule defined?",
      "Move right rule defined?",
      "Duplicates handling?",
    ],
    "DP 1D": [
      "State defined",
      "Transition defined",
      "Base case defined",
      "Memo vs tabulation chosen",
      "Complexity known",
    ],
    "DP 2D": [
      "State defined",
      "Transition defined",
      "Base case defined",
      "Memo vs tabulation chosen",
      "Complexity known",
    ],
    BFS: [
      "Graph vs grid identified",
      "BFS for shortest path",
      "Visited tracking",
      "Boundary checks / adjacency correct",
    ],
    DFS: [
      "Graph vs grid identified",
      "DFS for components",
      "Visited tracking",
      "Boundary checks / adjacency correct",
    ],
    Backtracking: [
      "Choices defined",
      "Base case correct",
      "Choose-explore-unchoose",
      "Pruning used (if possible)",
      "Duplicate control (if required)",
    ],
  };

  const items = checklists[pattern] || [
    "Pattern identified in 30 seconds",
    "Brute force idea written",
    "Optimized approach chosen",
    "Edge cases considered",
    "Complexity known",
    "Passed tests",
  ];

  return items.reduce((acc, item) => ({ ...acc, [item]: false }), {});
}

export function getSolutionChecklist(): Record<string, boolean> {
  const items = [
    "Identified pattern quickly",
    "Wrote brute-force idea",
    "Optimized correctly",
    "Handled edge cases",
    "Clean code without reference",
    "Passed all tests",
  ];
  return items.reduce((acc, item) => ({ ...acc, [item]: false }), {});
}
