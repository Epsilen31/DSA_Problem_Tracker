"use client";

import { isRevisionDue } from "@/lib/date";
import { Problem } from "@/lib/types";

interface StatsCardsProps {
  problems: Problem[];
}

export default function StatsCards({ problems }: StatsCardsProps) {
  const total = problems.length;
  const solved = problems.filter(
    (p) => p.status === "Solved" || p.status === "Solved Without Help"
  ).length;
  const revisionDue = problems.filter((p) => isRevisionDue(p.nextRevision)).length;
  const weakPatterns = problems.filter((p) => p.revision === "Weak Pattern").length;

  const stats = [
    { 
      label: "Total Problems", 
      value: total, 
      color: "stat-value-blue",
      bgColor: "stat-icon-blue",
      icon: (
        <svg className="stat-icon stat-icon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    { 
      label: "Solved", 
      value: solved, 
      color: "stat-value-green",
      bgColor: "stat-icon-green",
      icon: (
        <svg className="stat-icon stat-icon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      label: "Revision Due", 
      value: revisionDue, 
      color: "stat-value-orange",
      bgColor: "stat-icon-orange",
      icon: (
        <svg className="stat-icon stat-icon-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      label: "Weak Patterns", 
      value: weakPatterns, 
      color: "stat-value-red",
      bgColor: "stat-icon-red",
      icon: (
        <svg className="stat-icon stat-icon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="surface-card stat-card">
          <div className="stat-card-inner">
            <div className="stat-card-content">
              <p className="stat-label">{stat.label}</p>
              <p className={`stat-value ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`stat-icon-wrap ${stat.bgColor}`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
