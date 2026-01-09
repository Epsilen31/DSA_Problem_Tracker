"use client";

import { getPatternChecklist, getSolutionChecklist } from "@/lib/checklists";
import { Difficulty, Pattern, PATTERNS, Problem, Revision, Status, Confidence } from "@/lib/types";
import { useEffect, useState } from "react";
import Select from "@/components/Select";

interface ProblemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (problem: Omit<Problem, "id" | "createdAt" | "updatedAt" | "nextRevision">) => void;
  problem?: Problem;
}

export default function ProblemModal({ isOpen, onClose, onSave, problem }: ProblemModalProps) {
  const [formData, setFormData] = useState({
    problemName: "",
    pattern: "Two Pointers" as Pattern,
    difficulty: "Medium" as Difficulty,
    status: "Not Started" as Status,
    revision: "No" as Revision,
    confidence: "Medium" as Confidence,
    lastSolved: "",
    link: "",
    notes: "",
  });

  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (problem) {
      setFormData({
        problemName: problem.problemName,
        pattern: problem.pattern,
        difficulty: problem.difficulty,
        status: problem.status,
        revision: problem.revision,
        confidence: problem.confidence,
        lastSolved: problem.lastSolved || "",
        link: problem.link,
        notes: problem.notes,
      });
    } else {
      setFormData({
        problemName: "",
        pattern: "Two Pointers",
        difficulty: "Medium",
        status: "Not Started",
        revision: "No",
        confidence: "Medium",
        lastSolved: "",
        link: "",
        notes: "",
      });
    }
    setErrors([]);
  }, [problem, isOpen]);

  const validate = () => {
    const errs: string[] = [];
    if (!formData.problemName.trim()) {
      errs.push("Problem name is required");
    }
    setErrors(errs);
    return errs.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const checklists = problem
      ? problem.checklists
      : {
          patternChecklist: getPatternChecklist(formData.pattern),
          solutionChecklist: getSolutionChecklist(),
        };

    onSave({
      ...formData,
      lastSolved: formData.lastSolved || null,
      checklists,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="overlay-dim modal-backdrop">
      <div className="modal-shell modal-container fade-up">
        <div className="modal-header">
          <div className="modal-header-row">
            <h2 className="modal-title">
              {problem ? "Edit Problem" : "Add New Problem"}
            </h2>
            <button
              onClick={onClose}
              className="modal-close"
            >
              <svg className="modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="modal-body">

          {errors.length > 0 && (
            <div className="error-banner">
              <div className="error-banner-row">
                <svg className="error-banner-icon" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div>
                  {errors.map((err, i) => (
                    <div key={i} className="error-banner-text">
                      {err}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack">
            <div>
              <label className="field-label">
                Problem Name *
              </label>
              <input
                type="text"
                value={formData.problemName}
                onChange={(e) => setFormData({ ...formData, problemName: e.target.value })}
                className="field-input"
                placeholder="e.g., Two Sum"
              />
            </div>

            <div className="form-grid">
              <div>
                <label className="field-label">Pattern</label>
                <Select
                  value={formData.pattern}
                  onChange={(value) => setFormData({ ...formData, pattern: value as Pattern })}
                  options={PATTERNS.map((pattern) => ({ label: pattern, value: pattern }))}
                />
              </div>

              <div>
                <label className="field-label">Difficulty</label>
                <Select
                  value={formData.difficulty}
                  onChange={(value) => setFormData({ ...formData, difficulty: value as Difficulty })}
                  options={[
                    { label: "Easy", value: "Easy" },
                    { label: "Medium", value: "Medium" },
                    { label: "Hard", value: "Hard" },
                  ]}
                />
              </div>
            </div>

            

            <div>
              <label className="field-label">Link</label>
              <input
                type="url"
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                placeholder="https://leetcode.com/problems/..."
                className="field-input"
              />
            </div>

            <div>
              <label className="field-label">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                placeholder="Add any notes or observations..."
                className="field-textarea"
              />
            </div>

            <div className="form-footer">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {problem ? "Update Problem" : "Add Problem"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
