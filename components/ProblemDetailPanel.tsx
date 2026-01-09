"use client";

import { Problem } from "@/lib/types";

interface ProblemDetailPanelProps {
  problem: Problem | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateChecklists: (
    id: string,
    patternChecklist?: Record<string, boolean>,
    solutionChecklist?: Record<string, boolean>
  ) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

export default function ProblemDetailPanel({
  problem,
  isOpen,
  onClose,
  onUpdateChecklists,
  onUpdateNotes,
}: ProblemDetailPanelProps) {
  if (!isOpen || !problem) return null;

  const handlePatternChecklistChange = (item: string, checked: boolean) => {
    const updated = { ...problem.checklists.patternChecklist, [item]: checked };
    onUpdateChecklists(problem.id, updated, undefined);
  };

  const handleSolutionChecklistChange = (item: string, checked: boolean) => {
    const updated = { ...problem.checklists.solutionChecklist, [item]: checked };
    onUpdateChecklists(problem.id, undefined, updated);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="overlay-dim panel-backdrop"
        onClick={onClose}
      />
      
      {/* Side Panel */}
      <div className="panel-shell problem-panel">
        {/* Header */}
        <div className="panel-header">
          <div className="panel-header-content">
            <h2 className="panel-title">{problem.problemName}</h2>
            <p className="panel-subtitle">{problem.pattern}</p>
          </div>
          <button
            onClick={onClose}
            className="panel-close"
            aria-label="Close panel"
          >
            <svg className="panel-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="panel-body">
          {/* Pattern Checklist */}
          <div>
            <h3 className="panel-section-title">
              <svg className="panel-section-icon panel-section-icon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Pattern Checklist
            </h3>
            <div className="panel-checklist">
              {Object.entries(problem.checklists.patternChecklist).map(([item, checked]) => (
                <label key={item} className="checklist-item">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => handlePatternChecklistChange(item, e.target.checked)}
                    className="checklist-input checklist-input-blue"
                  />
                  <span className={`checklist-text ${checked ? "checklist-text-checked" : ""}`}>
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Solution Checklist */}
          <div>
            <h3 className="panel-section-title">
              <svg className="panel-section-icon panel-section-icon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Solution Checklist
            </h3>
            <div className="panel-checklist">
              {Object.entries(problem.checklists.solutionChecklist).map(([item, checked]) => (
                <label key={item} className="checklist-item">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => handleSolutionChecklistChange(item, e.target.checked)}
                    className="checklist-input checklist-input-green"
                  />
                  <span className={`checklist-text ${checked ? "checklist-text-checked" : ""}`}>
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
