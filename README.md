# DSA Problem Tracker

A clean, responsive web application to track your Data Structures & Algorithms problem-solving progress.

## Features

### Dashboard
- Track problems with detailed metadata (pattern, difficulty, status, confidence, etc.)
- Smart revision system with automatic next revision date calculation
- Filter by pattern, status, and revision due
- Sort by multiple criteria
- Revision due highlighting
- Problem details side panel with checklists and notes
- Sample data loader for quick start

### Analytics
- Problems per pattern (bar chart)
- Status distribution per pattern (stacked bar chart)
- Difficulty distribution (pie chart)
- Solved over time (line chart)
- Weak patterns ranking table
- Time range and pattern filters

### Data Model
Each problem includes:
- Basic info: name, pattern, difficulty, status, confidence
- Revision tracking: last solved date, next revision date (auto-calculated)
- Links to problem source
- Pattern-specific checklists
- Solution checklists
- Personal notes

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Storage**: Browser localStorage (no backend required)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- pnpm (or npm/yarn)

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Run the development server:
```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### First Time Usage

1. Click "Load Sample Data" to populate with 8 example problems
2. Or click "Add Problem" to create your first problem manually
3. Click on any row to view/edit checklists and notes
4. Navigate to Analytics to see visualizations

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Dashboard page
│   ├── analytics/
│   │   └── page.tsx        # Analytics page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── StatsCards.tsx      # Summary statistics
│   ├── Filters.tsx         # Filter controls
│   ├── ProblemTable.tsx    # Problems table
│   ├── ProblemModal.tsx    # Add/Edit modal
│   └── ProblemDetailPanel.tsx  # Side panel for checklists
├── hooks/
│   └── useProblems.ts      # Main data management hook
├── lib/
│   ├── types.ts            # TypeScript types
│   ├── storage.ts          # localStorage helpers
│   ├── date.ts             # Date utilities
│   ├── checklists.ts       # Pattern checklists
│   └── sampleData.ts       # Sample data generator
└── README.md
```

## Key Features Explained

### Revision System
- **No**: No revision needed
- **Revisit in 2 days**: Auto-calculates next revision date (lastSolved + 2 days)
- **Revisit in 7 days**: Auto-calculates next revision date (lastSolved + 7 days)
- **Weak Pattern**: Marks pattern as weak for focused practice

### Pattern Checklists
Each pattern has a custom checklist:
- Sliding Window: window type, expand/shrink logic, complexity
- Two Pointers: sorting, movement rules, duplicates
- DP: state, transition, base case, memo vs tabulation
- BFS/DFS: graph identification, visited tracking, boundary checks
- Backtracking: choices, base case, pruning
- Generic: pattern identification, approaches, edge cases

### Solution Checklist
Universal checklist for all problems:
- Pattern identification speed
- Brute force approach
- Optimization
- Edge case handling
- Code quality
- Test passing

## Build for Production

```bash
pnpm build
pnpm start
```

## License

MIT
