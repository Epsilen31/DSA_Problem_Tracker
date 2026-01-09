"use client";

import { isRevisionDue } from "@/lib/date";
import { Problem } from "@/lib/types";

interface ProblemTableProps {
  problems: Problem[];
  onDelete: (id: string) => void;
  onRowClick: (problem: Problem) => void;
  onToggleSolved: (problem: Problem, solved: boolean) => void;
  onToggleRevision: (problem: Problem, active: boolean) => void;
  onOpenNote: (problem: Problem) => void;
}

export default function ProblemTable({
  problems,
  onDelete,
  onRowClick,
  onToggleSolved,
  onToggleRevision,
  onOpenNote,
}: ProblemTableProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "pill-easy";
      case "Medium":
        return "pill-medium";
      case "Hard":
        return "pill-hard";
      default:
        return "pill-neutral";
    }
  };

  if (problems.length === 0) {
    return (
      <div className="surface-card empty-state">
        <svg className="empty-state-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="empty-state-title">No problems</h3>
        <p className="empty-state-text">Get started by adding your first problem.</p>
      </div>
    );
  }

  return (
    <div className="surface-card table-card">
      <div className="table-scroll">
        <table className="table-shell">
          <thead>
            <tr>
              <th className="table-head-cell table-head-center">
                Status
              </th>
              <th className="table-head-cell table-head-left">
                Problem
              </th>
              <th className="table-head-cell table-head-center">
                Link
              </th>
              <th className="table-head-cell table-head-center">
                Pattern
              </th>
              <th className="table-head-cell table-head-center">
                Difficulty
              </th>
              <th className="table-head-cell table-head-left">
                Revision
              </th>
              <th className="table-head-cell table-head-center">
                Note
              </th>
              <th className="table-head-cell table-head-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem) => {
              const revisionDue = isRevisionDue(problem.nextRevision);
              return (
                <tr key={problem.id} className={`table-row ${revisionDue ? "table-row-due" : ""}`}>
                  <td className="table-cell table-cell-center">
                    <input
                      type="checkbox"
                      checked={problem.status === "Solved" || problem.status === "Solved Without Help"}
                      onChange={(e) => {
                        e.stopPropagation();
                        onToggleSolved(problem, e.target.checked);
                      }}
                      className="status-checkbox"
                      aria-label="Mark solved"
                    />
                  </td>
                  <td className="table-cell">
                    <div className="table-problem">
                      <button
                        type="button"
                        className="table-problem-button"
                        onClick={() => onRowClick(problem)}
                      >
                        {problem.problemName}
                      </button>
                      {revisionDue && (
                        <span className="revision-badge">
                          REVISION DUE
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="table-cell table-cell-center table-cell-link">
                    {problem.link ? (
                      <a
                        href={problem.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="table-link-icon"
                        title="Open Link"
                      >
                        <svg className="icon-button-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="table-cell table-cell-center table-cell-medium">{problem.pattern}</td>
                  <td className="table-cell table-cell-center">
                    <span
                      className={`pill ${getDifficultyColor(problem.difficulty)}`}
                    >
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="table-cell table-cell-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleRevision(problem, problem.revision === "No");
                      }}
                      className={`revision-toggle ${problem.revision !== "No" ? "revision-toggle-active" : ""}`}
                      title="Toggle revision"
                    >
                      {problem.revision !== "No" ? (
                        <svg className="revision-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path d="M6 2a2 2 0 00-2 2v14l6-3 6 3V4a2 2 0 00-2-2H6z" />
                        </svg>
                      ) : (
                        <svg className="revision-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 2.8h8a1.4 1.4 0 011.4 1.4v13l-5.4-2.7-5.4 2.7v-13A1.4 1.4 0 016 2.8z" />
                        </svg>
                      )}
                    </button>
                  </td>
                  <td className="table-cell table-cell-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenNote(problem);
                      }}
                      className="icon-button icon-button-note"
                      title="Open Notes"
                    >
                      <svg className="icon-button-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h6m2 8H7a2 2 0 01-2-2V6a2 2 0 012-2h7l5 5v9a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </td>
                  <td className="table-cell">
                    <div className="table-actions">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm("Delete this problem?")) {
                            onDelete(problem.id);
                          }
                        }}
                        className="icon-button icon-button-delete"
                        title="Delete Problem"
                      >
                        <svg className="icon-button-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
