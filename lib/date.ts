import { Revision } from "./types";

export function computeNextRevision(
  revision: Revision,
  lastSolved: string | null
): string | null {
  if (!lastSolved) return null;

  const date = new Date(lastSolved);
  if (isNaN(date.getTime())) return null;

  if (revision === "Revisit in 2 days") {
    date.setDate(date.getDate() + 2);
    return date.toISOString().split("T")[0];
  }

  if (revision === "Revisit in 7 days") {
    date.setDate(date.getDate() + 7);
    return date.toISOString().split("T")[0];
  }

  return null;
}

export function isRevisionDue(nextRevision: string | null): boolean {
  if (!nextRevision) return false;
  const today = new Date().toISOString().split("T")[0];
  return nextRevision <= today;
}

export function getTodayISO(): string {
  return new Date().toISOString().split("T")[0];
}
