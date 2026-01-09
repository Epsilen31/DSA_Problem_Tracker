"use client";

import { PATTERNS } from "@/lib/types";
import Select from "@/components/Select";

interface FiltersProps {
  selectedPattern: string;
  selectedStatus: string;
  revisionDueOnly: boolean;
  sortBy: string;
  onPatternChange: (pattern: string) => void;
  onStatusChange: (status: string) => void;
  onRevisionDueChange: (value: boolean) => void;
  onSortChange: (sort: string) => void;
}

export default function Filters({
  selectedPattern,
  selectedStatus,
  revisionDueOnly,
  sortBy,
  onPatternChange,
  onStatusChange,
  onRevisionDueChange,
  onSortChange,
}: FiltersProps) {
  return (
    <div className="surface-card filters-card">
      <div className="filters-grid">
        <div>
          <label htmlFor="filter-pattern" className="field-label">
            Filter by Pattern
          </label>
          <Select
            id="filter-pattern"
            value={selectedPattern}
            onChange={onPatternChange}
            options={[
              { label: "All Patterns", value: "" },
              ...PATTERNS.map((pattern) => ({ label: pattern, value: pattern })),
            ]}
          />
        </div>

        <div>
          <label htmlFor="filter-status" className="field-label">
            Filter by Status
          </label>
          <Select
            id="filter-status"
            value={selectedStatus}
            onChange={onStatusChange}
            options={[
              { label: "All Status", value: "" },
              { label: "Not Started", value: "Not Started" },
              { label: "Attempted", value: "Attempted" },
              { label: "Solved", value: "Solved" },
              { label: "Solved Without Help", value: "Solved Without Help" },
            ]}
          />
        </div>

        <div>
          <label htmlFor="sort-by" className="field-label">
            Sort By
          </label>
          <Select
            id="sort-by"
            value={sortBy}
            onChange={onSortChange}
            options={[
              { label: "Created Date", value: "createdAt" },
              { label: "Pattern", value: "pattern" },
              { label: "Difficulty", value: "difficulty" },
              { label: "Status", value: "status" },
              { label: "Next Revision", value: "nextRevision" },
            ]}
          />
        </div>

        <div className="filters-toggle">
          <label className="toggle-card">
            <input
              type="checkbox"
              checked={revisionDueOnly}
              onChange={(e) => onRevisionDueChange(e.target.checked)}
              className="toggle-input"
            />
            <span className="toggle-text">Revision Due Only</span>
          </label>
        </div>
      </div>
    </div>
  );
}
