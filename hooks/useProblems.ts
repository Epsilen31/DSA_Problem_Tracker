"use client";

import { computeNextRevision } from "@/lib/date";
import { createProblemBankProblems } from "@/lib/problemBank";
import { loadProblems, saveProblems } from "@/lib/storage";
import { Problem } from "@/lib/types";
import { useEffect, useState } from "react";

export function useProblems() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load problems on mount (client-side only)
  useEffect(() => {
    const loaded = loadProblems();
    const bank = createProblemBankProblems();
    const hasBank = loaded.some((problem) => problem.id.startsWith("bank-"));
    const initial =
      loaded.length > 0 ? (hasBank ? loaded : [...loaded, ...bank]) : bank;
    setProblems(initial);
    setIsLoaded(true);
  }, []);

  // Save problems whenever they change
  useEffect(() => {
    if (isLoaded && problems.length >= 0) {
      saveProblems(problems);
    }
  }, [problems, isLoaded]);

  const addProblem = (problem: Omit<Problem, "id" | "createdAt" | "updatedAt" | "nextRevision">) => {
    const now = Date.now();
    const newProblem: Problem = {
      ...problem,
      id: `problem-${now}-${Math.random().toString(36).substring(2, 11)}`,
      nextRevision: computeNextRevision(problem.revision, problem.lastSolved),
      createdAt: now,
      updatedAt: now,
    };
    setProblems((prev) => [...prev, newProblem]);
  };

  const updateProblem = (id: string, updates: Partial<Problem>) => {
    setProblems((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const updated = { ...p, ...updates, updatedAt: Date.now() };
        if (updates.revision !== undefined || updates.lastSolved !== undefined) {
          updated.nextRevision = computeNextRevision(
            updated.revision,
            updated.lastSolved
          );
        }
        return updated;
      })
    );
  };

  const deleteProblem = (id: string) => {
    setProblems((prev) => prev.filter((p) => p.id !== id));
  };

  const updateChecklists = (
    id: string,
    patternChecklist?: Record<string, boolean>,
    solutionChecklist?: Record<string, boolean>
  ) => {
    setProblems((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          checklists: {
            patternChecklist: patternChecklist ?? p.checklists.patternChecklist,
            solutionChecklist: solutionChecklist ?? p.checklists.solutionChecklist,
          },
          updatedAt: Date.now(),
        };
      })
    );
  };

  const updateNotes = (id: string, notes: string) => {
    setProblems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, notes, updatedAt: Date.now() } : p))
    );
  };

  const loadSampleData = (sampleProblems: Problem[]) => {
    setProblems(sampleProblems);
  };

  return {
    problems,
    isLoaded,
    addProblem,
    updateProblem,
    deleteProblem,
    updateChecklists,
    updateNotes,
    loadSampleData,
  };
}
