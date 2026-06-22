"use client";

import { computeNextRevision } from "@/lib/date";
import { Problem } from "@/lib/types";
import { useEffect, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = await response.json();
      if (data?.error) message = data.error;
    } catch {
      // no-op
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export function useProblems() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    request<Problem[]>("/api/problems")
      .then((data) => {
        if (active) setProblems(data);
      })
      .catch(() => {
        if (active) setProblems([]);
      })
      .finally(() => {
        if (active) setIsLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const addProblem = async (
    problem: Omit<Problem, "id" | "createdAt" | "updatedAt" | "nextRevision">
  ) => {
    const payload = {
      ...problem,
      nextRevision: computeNextRevision(problem.revision, problem.lastSolved),
    };
    const created = await request<Problem>("/api/problems", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    setProblems((prev) => [...prev, created]);
  };

  const updateProblem = async (id: string, updates: Partial<Problem>) => {
    const current = problems.find((p) => p.id === id);
    if (!current) return;

    const merged = { ...current, ...updates };
    const payload: Partial<Problem> = { ...updates };
    if (updates.revision !== undefined || updates.lastSolved !== undefined) {
      payload.nextRevision = computeNextRevision(
        merged.revision,
        merged.lastSolved
      );
    }

    const updated = await request<Problem>(`/api/problems/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });

    setProblems((prev) => prev.map((p) => (p.id === id ? updated : p)));
  };

  const deleteProblem = async (id: string) => {
    await request(`/api/problems/${id}`, { method: "DELETE" });
    setProblems((prev) => prev.filter((p) => p.id !== id));
  };

  const updateChecklists = (
    id: string,
    patternChecklist?: Record<string, boolean>,
    solutionChecklist?: Record<string, boolean>
  ) => {
    const current = problems.find((p) => p.id === id);
    if (!current) return;
    updateProblem(id, {
      checklists: {
        patternChecklist: patternChecklist ?? current.checklists.patternChecklist,
        solutionChecklist: solutionChecklist ?? current.checklists.solutionChecklist,
      },
    });
  };

  const updateNotes = (id: string, notes: string) => {
    updateProblem(id, { notes });
  };

  return {
    problems,
    isLoaded,
    addProblem,
    updateProblem,
    deleteProblem,
    updateChecklists,
    updateNotes,
  };
}
