"use client";

import Navbar from "@/components/Navbar";
import Select from "@/components/Select";
import { useProblems } from "@/hooks/useProblems";
import { isRevisionDue } from "@/lib/date";
import { PATTERNS } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export default function Analytics() {
  const { problems, isLoaded } = useProblems();
  const [timeRange, setTimeRange] = useState("all");
  const [selectedPattern, setSelectedPattern] = useState("");
  const [viewport, setViewport] = useState<"mobile" | "tablet" | "desktop">("desktop");

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setViewport("mobile");
      } else if (width < 1024) {
        setViewport("tablet");
      } else {
        setViewport("desktop");
      }
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const filteredProblems = useMemo(() => {
    let filtered = [...problems];

    if (selectedPattern) {
      filtered = filtered.filter((p) => p.pattern === selectedPattern);
    }

    if (timeRange !== "all") {
      const days = Number.parseInt(timeRange, 10);
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);
      const cutoffStr = cutoff.toISOString().split("T")[0];
      filtered = filtered.filter((p) => p.lastSolved && p.lastSolved >= cutoffStr);
    }

    return filtered;
  }, [problems, selectedPattern, timeRange]);

  const problemsPerPattern = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredProblems.forEach((p) => {
      counts[p.pattern] = (counts[p.pattern] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([pattern, count]) => ({ pattern, count }))
      .sort((a, b) => b.count - a.count);
  }, [filteredProblems]);

  const statusDistribution = useMemo(() => {
    interface StatusData {
      pattern: string;
      "Not Started": number;
      Attempted: number;
      Solved: number;
      "Solved Without Help": number;
    }
    const data: Record<string, Omit<StatusData, "pattern">> = {};
    filteredProblems.forEach((p) => {
      if (!data[p.pattern]) {
        data[p.pattern] = {
          "Not Started": 0,
          Attempted: 0,
          Solved: 0,
          "Solved Without Help": 0,
        };
      }
      data[p.pattern][p.status]++;
    });
    return Object.entries(data)
      .map(([pattern, statuses]): StatusData => ({
        pattern,
        ...statuses,
      }))
      .sort((a, b) => {
        const totalA = a["Not Started"] + a.Attempted + a.Solved + a["Solved Without Help"];
        const totalB = b["Not Started"] + b.Attempted + b.Solved + b["Solved Without Help"];
        return totalB - totalA;
      });
  }, [filteredProblems]);

  const difficultyDistribution = useMemo(() => {
    const counts = { Easy: 0, Medium: 0, Hard: 0 };
    filteredProblems.forEach((p) => {
      counts[p.difficulty]++;
    });
    return [
      { name: "Easy", value: counts.Easy },
      { name: "Medium", value: counts.Medium },
      { name: "Hard", value: counts.Hard },
    ];
  }, [filteredProblems]);

  const solvedOverTime = useMemo(() => {
    const dateCounts: Record<string, number> = {};
    filteredProblems.forEach((p) => {
      if (p.lastSolved) {
        dateCounts[p.lastSolved] = (dateCounts[p.lastSolved] || 0) + 1;
      }
    });
    return Object.entries(dateCounts)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredProblems]);

  const weakPatterns = useMemo(() => {
    const patternScores: Record<string, { revisionDue: number; weak: number }> = {};
    problems.forEach((p) => {
      if (!patternScores[p.pattern]) {
        patternScores[p.pattern] = { revisionDue: 0, weak: 0 };
      }
      if (isRevisionDue(p.nextRevision)) {
        patternScores[p.pattern].revisionDue++;
      }
      if (p.revision === "Weak Pattern") {
        patternScores[p.pattern].weak++;
      }
    });
    return Object.entries(patternScores)
      .map(([pattern, scores]) => ({
        pattern,
        revisionDue: scores.revisionDue,
        weak: scores.weak,
        total: scores.revisionDue + scores.weak,
      }))
      .filter((p) => p.total > 0)
      .sort((a, b) => b.total - a.total);
  }, [problems]);

  const COLORS = ["#10b981", "#f59e0b", "#ef4444"];
  const axisAngle = viewport === "mobile" ? -65 : viewport === "tablet" ? -45 : -30;
  const axisHeight = viewport === "mobile" ? 180 : viewport === "tablet" ? 140 : 120;
  const axisInterval = viewport === "mobile" ? 0 : 0;
  const axisTickMargin = viewport === "mobile" ? 12 : 8;
  const chartHeight = viewport === "mobile" ? 240 : 300;
  const chartHeightTall = viewport === "mobile" ? 320 : 400;

  const formatPatternTick = (value: string) => {
    if (viewport !== "mobile") return value;
    if (value.length <= 10) return value;
    return `${value.slice(0, 10)}...`;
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

      <main className="page-main page-main-analytics analytics-page">
        <div className="page-stack analytics-stack">
          <div className="analytics-hero">
            <div className="analytics-hero-text">
              <span className="analytics-badge">Insight Layer</span>
              <h1 className="analytics-title">Analytics</h1>
              <p className="analytics-subtitle">
                Pattern momentum, mastery mix, and revision pressure in one view.
              </p>
            </div>
            <div className="analytics-hero-orbit" aria-hidden="true" />
          </div>

          <div className="surface-card analytics-filters analytics-filters-modern">
            <div className="form-grid">
              <div>
                <label htmlFor="time-range" className="field-label">
                  Time Range (for Solved Over Time)
                </label>
                <Select
                  id="time-range"
                  value={timeRange}
                  onChange={setTimeRange}
                  options={[
                    { label: "All Time", value: "all" },
                    { label: "Last 7 Days", value: "7" },
                    { label: "Last 30 Days", value: "30" },
                    { label: "Last 90 Days", value: "90" },
                  ]}
                />
              </div>
              <div>
                <label htmlFor="pattern-filter" className="field-label">
                  Pattern Filter
                </label>
                <Select
                  id="pattern-filter"
                  value={selectedPattern}
                  onChange={setSelectedPattern}
                  options={[
                    { label: "All Patterns", value: "" },
                    ...PATTERNS.map((pattern) => ({ label: pattern, value: pattern })),
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="surface-card analytics-card analytics-card-modern">
            <div className="analytics-card-header">
              <h2 className="analytics-card-title">
                <svg className="analytics-icon analytics-icon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Problems per Pattern
              </h2>
              <span className="analytics-chip">Coverage</span>
            </div>
            <ResponsiveContainer width="100%" height={chartHeight}>
              <BarChart data={problemsPerPattern}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="pattern"
                  angle={axisAngle}
                  textAnchor="end"
                  height={axisHeight}
                  interval={axisInterval}
                  tickMargin={axisTickMargin}
                  tickFormatter={formatPatternTick}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="surface-card analytics-card analytics-card-modern">
            <div className="analytics-card-header">
              <h2 className="analytics-card-title">
                <svg className="analytics-icon analytics-icon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                Status Distribution per Pattern
              </h2>
              <span className="analytics-chip">Balance</span>
            </div>
            <ResponsiveContainer width="100%" height={chartHeightTall}>
              <BarChart data={statusDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="pattern"
                  angle={axisAngle}
                  textAnchor="end"
                  height={axisHeight}
                  interval={axisInterval}
                  tickMargin={axisTickMargin}
                  tickFormatter={formatPatternTick}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Not Started" stackId="a" fill="#6b7280" />
                <Bar dataKey="Attempted" stackId="a" fill="#f59e0b" />
                <Bar dataKey="Solved" stackId="a" fill="#3b82f6" />
                <Bar dataKey="Solved Without Help" stackId="a" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="analytics-grid analytics-grid-modern">
            <div className="surface-card analytics-card analytics-card-modern">
              <div className="analytics-card-header">
                <h2 className="analytics-card-title">
                  <svg className="analytics-icon analytics-icon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                  Difficulty Distribution
                </h2>
                <span className="analytics-chip">Mix</span>
              </div>
              <ResponsiveContainer width="100%" height={chartHeight}>
                <PieChart>
                  <Pie
                    data={difficultyDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={viewport === "mobile" ? false : ({ name, value }) => `${name}: ${value}`}
                    outerRadius={viewport === "mobile" ? 60 : 80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {difficultyDistribution.map((entry) => (
                      <Cell key={entry.name} fill={COLORS[["Easy", "Medium", "Hard"].indexOf(entry.name)]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="surface-card analytics-card analytics-card-modern">
              <div className="analytics-card-header">
                <h2 className="analytics-card-title">
                  <svg className="analytics-icon analytics-icon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                  Solved Over Time
                </h2>
                <span className="analytics-chip">Tempo</span>
              </div>
              {solvedOverTime.length > 0 ? (
                <ResponsiveContainer width="100%" height={chartHeight}>
                  <LineChart data={solvedOverTime}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(value) => (viewport === "mobile" ? value.slice(5) : value)} />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="chart-empty">
                  No solved problems in selected time range
                </div>
              )}
            </div>
          </div>

          <div className="surface-card analytics-card analytics-card-modern analytics-card-alert">
            <div className="analytics-card-header">
              <h2 className="analytics-card-title">
                <svg className="analytics-icon analytics-icon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Weak Patterns Ranking
              </h2>
              <span className="analytics-chip analytics-chip-warn">Attention</span>
            </div>
            {weakPatterns.length > 0 ? (
              <div className="table-scroll">
                <table className="table-shell analytics-table">
                  <thead>
                    <tr>
                      <th className="table-head-cell table-head-left">
                        Pattern
                      </th>
                      <th className="table-head-cell table-head-left">
                        Revision Due
                      </th>
                      <th className="table-head-cell table-head-left">
                        Weak Pattern
                      </th>
                      <th className="table-head-cell table-head-left">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {weakPatterns.map((p) => (
                      <tr key={p.pattern} className="table-row">
                        <td className="table-cell table-cell-medium">
                          {p.pattern}
                        </td>
                        <td className="table-cell table-cell-muted">{p.revisionDue}</td>
                        <td className="table-cell table-cell-muted">{p.weak}</td>
                        <td className="table-cell table-cell-strong">
                          {p.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="table-empty">
                No weak patterns identified. Great job!
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
