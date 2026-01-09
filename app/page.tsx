"use client";

import Filters from "@/components/Filters";
import Navbar from "@/components/Navbar";
import ProblemDetailPanel from "@/components/ProblemDetailPanel";
import ProblemModal from "@/components/ProblemModal";
import ProblemTable from "@/components/ProblemTable";
import StatsCards from "@/components/StatsCards";
import { useProblems } from "@/hooks/useProblems";
import { getTodayISO, isRevisionDue } from "@/lib/date";
import { getSampleProblems } from "@/lib/sampleData";
import { PATTERNS, Problem } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";

export default function Dashboard() {
  const {
    problems,
    isLoaded,
    addProblem,
    updateProblem,
    deleteProblem,
    updateChecklists,
    updateNotes,
    loadSampleData,
  } = useProblems();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState<Problem | undefined>();
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [noteProblemId, setNoteProblemId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  const [selectedPattern, setSelectedPattern] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [revisionDueOnly, setRevisionDueOnly] = useState(false);
  const [sortBy, setSortBy] = useState("createdAt");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const filteredAndSortedProblems = useMemo(() => {
    let filtered = [...problems];

    if (selectedPattern) {
      filtered = filtered.filter((p) => p.pattern === selectedPattern);
    }

    if (selectedStatus) {
      filtered = filtered.filter((p) => p.status === selectedStatus);
    }

    if (revisionDueOnly) {
      filtered = filtered.filter((p) => isRevisionDue(p.nextRevision));
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "pattern":
          return a.pattern.localeCompare(b.pattern);
        case "difficulty": {
          const order = { Easy: 1, Medium: 2, Hard: 3 };
          return order[a.difficulty] - order[b.difficulty];
        }
        case "status":
          return a.status.localeCompare(b.status);
        case "nextRevision": {
          if (!a.nextRevision && !b.nextRevision) return 0;
          if (!a.nextRevision) return 1;
          if (!b.nextRevision) return -1;
          return a.nextRevision.localeCompare(b.nextRevision);
        }
        default:
          return b.createdAt - a.createdAt;
      }
    });

    return filtered;
  }, [problems, selectedPattern, selectedStatus, revisionDueOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSortedProblems.length / pageSize));

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPattern, selectedStatus, revisionDueOnly, sortBy]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const pagedProblems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSortedProblems.slice(start, start + pageSize);
  }, [filteredAndSortedProblems, currentPage]);

  const patternProgress = useMemo(() => {
    return PATTERNS.map((pattern) => {
      const items = problems.filter((p) => p.pattern === pattern);
      const total = items.length;
      const solved = items.filter(
        (p) => p.status === "Solved" || p.status === "Solved Without Help"
      ).length;
      return { pattern, total, solved };
    }).filter((entry) => entry.total > 0);
  }, [problems]);

  const handleAddClick = () => {
    setEditingProblem(undefined);
    setIsModalOpen(true);
  };

  const handleEditClick = (problem: Problem) => {
    setEditingProblem(problem);
    setIsModalOpen(true);
  };

  const handleSave = (problemData: Omit<Problem, "id" | "createdAt" | "updatedAt" | "nextRevision">) => {
    if (editingProblem) {
      updateProblem(editingProblem.id, problemData);
    } else {
      addProblem(problemData);
    }
  };

  const handleRowClick = (problem: Problem) => {
    setSelectedProblemId(problem.id);
    setIsPanelOpen(true);
  };

  const handleOpenNote = (problem: Problem) => {
    setNoteProblemId(problem.id);
    setNoteDraft(problem.notes);
  };

  const handleSaveNote = () => {
    if (!noteProblemId) return;
    updateNotes(noteProblemId, noteDraft);
    setNoteProblemId(null);
    setNoteDraft("");
  };

  const handleCloseNote = () => {
    setNoteProblemId(null);
    setNoteDraft("");
  };

  const handleToggleSolved = (problem: Problem, solved: boolean) => {
    if (solved) {
      const today = getTodayISO();
      updateProblem(problem.id, {
        status: "Solved",
        confidence: "Medium",
        revision: problem.revision,
        lastSolved: today,
      });
      return;
    }
    updateProblem(problem.id, {
      status: "Not Started",
      revision: "No",
      confidence: "Low",
      lastSolved: null,
    });
  };

  const handleLoadSample = () => {
    if (confirm("Load sample data? This will replace existing data.")) {
      loadSampleData(getSampleProblems());
    }
  };

  if (!isLoaded) {
    return (
      <div className="page">
        <Navbar />
        <div className="page-loading">
          <div className="loading-text">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar />

      <main className="page-main">
        <div className="page-stack">
          {/* Header Section */}
          <div className="page-header">
            <div>
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">Track and manage your DSA problem-solving progress</p>
            </div>
            <div className="page-actions">
              {problems.length === 0 && (
                <button
                  onClick={handleLoadSample}
                  className="btn-secondary"
                >
                  <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Load Sample Data
                </button>
              )}
              <button
                onClick={handleAddClick}
                className="btn-primary"
              >
                <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Problem
              </button>
            </div>
          </div>

          <StatsCards problems={problems} />

          <section className="pattern-progress-card">
            <div className="pattern-progress-header">
              <h2 className="pattern-progress-title">Pattern Progress</h2>
              <p className="pattern-progress-subtitle">Solved coverage by pattern</p>
            </div>
            <div className="pattern-progress-list">
              {patternProgress.map((entry) => {
                const percent = entry.total ? Math.round((entry.solved / entry.total) * 100) : 0;
                return (
                  <div key={entry.pattern} className="pattern-progress-row">
                    <div className="pattern-progress-label">{entry.pattern}</div>
                    <div className="pattern-progress-track">
                      <div
                        className="pattern-progress-fill"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <div className="pattern-progress-count">
                      {entry.solved} / {entry.total}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <Filters
            selectedPattern={selectedPattern}
            selectedStatus={selectedStatus}
            revisionDueOnly={revisionDueOnly}
            sortBy={sortBy}
            onPatternChange={setSelectedPattern}
            onStatusChange={setSelectedStatus}
            onRevisionDueChange={setRevisionDueOnly}
            onSortChange={setSortBy}
          />

          <ProblemTable
            problems={pagedProblems}
            onDelete={deleteProblem}
            onRowClick={handleRowClick}
            onToggleSolved={handleToggleSolved}
            onToggleRevision={(problem, active) => {
              if (active) {
                updateProblem(problem.id, {
                  revision: "Revisit in 2 days",
                  lastSolved: getTodayISO(),
                });
                return;
              }
              updateProblem(problem.id, {
                revision: "No",
                lastSolved: null,
              });
            }}
            onOpenNote={handleOpenNote}
          />
          <div className="pagination-bar">
            <button
              type="button"
              className="pagination-button"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <span aria-hidden="true">←</span>
            </button>
            <span className="pagination-text">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              className="pagination-button"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </main>

      <ProblemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        problem={editingProblem}
      />

      <ProblemDetailPanel
        problem={selectedProblemId ? problems.find((p) => p.id === selectedProblemId) ?? null : null}
        isOpen={isPanelOpen}
        onClose={() => {
          setIsPanelOpen(false);
          setSelectedProblemId(null);
        }}
        onUpdateChecklists={updateChecklists}
        onUpdateNotes={updateNotes}
      />

      {noteProblemId && (
        <div className="overlay-dim note-dialog-backdrop">
          <div className="modal-shell note-dialog">
            <div className="modal-header note-dialog-header">
              <div className="modal-header-row">
                <h2 className="modal-title">Quick Note</h2>
                <button className="modal-close" onClick={handleCloseNote}>
                  <svg className="modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="modal-body note-dialog-body">
              <textarea
                className="field-textarea note-dialog-textarea"
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                rows={6}
                placeholder="Add your notes..."
              />
              <div className="form-footer note-dialog-actions">
                <button className="btn-secondary" onClick={handleCloseNote}>
                  Cancel
                </button>
                <button className="btn-primary" onClick={handleSaveNote}>
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
