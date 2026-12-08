# Design Document: SSC CGL 2027 Study Notes Website

**Version:** 1.0
**Date:** December 5, 2026
**Status:** Draft for Approval

## 1. Architecture Overview

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Docusaurus 3 (React 18)                 │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────┐  ┌────────────┐  ┌────────────┐           │
│  │  7 Docs    │  │  Custom    │  │   Static   │           │
│  │ Instances  │  │   Plugin   │  │   Pages    │           │
│  │ (MDX 3)    │  │ (Aggreg.)  │  │  (React)   │           │
│  └────────────┘  └────────────┘  └────────────┘           │
│         │                │               │                   │
│         └────────────────┴───────────────┘                   │
│                          │                                   │
│         ┌────────────────┴────────────────┐                 │
│         │   Shared TypeScript Types       │                 │
│         │   (Frontmatter, Exam Data)      │                 │
│         └────────────────┬────────────────┘                 │
│                          │                                   │
│         ┌────────────────┴────────────────┐                 │
│         │   localStorage Service Layer    │                 │
│         │   (Versioned Schema)            │                 │
│         └─────────────────────────────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 Directory Structure

```
ssc-cgl-2027/
├── .github/
│   └── workflows/
│       └── deploy.yml                 # CI/CD pipeline
├── docs/
│   ├── quant/
│   │   ├── arithmetic/
│   │   │   ├── _category_.json
│   │   │   ├── percentage.mdx
│   │   │   ├── profit-loss.mdx
│   │   │   └── ... (all 14 arithmetic topics)
│   │   ├── algebra/
│   │   │   └── _category_.json
│   │   ├── geometry/
│   │   ├── mensuration/
│   │   ├── trigonometry/
│   │   ├── data-interpretation/
│   │   ├── statistics/
│   │   └── advanced-tier2/
│   ├── reasoning/
│   │   ├── verbal/
│   │   │   ├── _category_.json
│   │   │   ├── analogy.mdx
│   │   │   └── ... (all verbal topics)
│   │   └── non-verbal/
│   ├── english/
│   │   ├── grammar/
│   │   ├── vocabulary/
│   │   └── ... (all english topics)
│   ├── gk/
│   │   ├── history/
│   │   │   ├── ancient.mdx
│   │   │   ├── medieval.mdx
│   │   │   └── modern.mdx
│   │   ├── geography/
│   │   ├── polity/
│   │   ├── economy/
│   │   ├── science/
│   │   │   ├── physics.mdx
│   │   │   ├── chemistry.mdx
│   │   │   └── biology.mdx
│   │   └── static-gk/
│   ├── computer/
│   │   ├── fundamentals/
│   │   ├── hardware/
│   │   ├── software/
│   │   ├── networking/
│   │   ├── internet/
│   │   ├── security/
│   │   ├── ms-office/
│   │   └── dest-cpt/
│   ├── strategy/
│   │   ├── roadmap.mdx
│   │   ├── mock-analysis.mdx
│   │   ├── resources.mdx
│   │   ├── exam-pattern.mdx
│   │   └── posts-career.mdx
│   └── current-affairs/
│       └── 2027/
│           ├── 01-january.mdx
│           ├── 02-february.mdx
│           └── ...
├── src/
│   ├── components/
│   │   ├── Callout.tsx
│   │   ├── FormulaBox.tsx
│   │   ├── Trick.tsx
│   │   ├── PYQ.tsx
│   │   ├── Quiz/
│   │   │   ├── Quiz.tsx
│   │   │   └── MCQ.tsx
│   │   ├── Flashcard/
│   │   │   ├── Flashcard.tsx
│   │   │   └── FlashcardDeck.tsx
│   │   ├── MistakeLog.tsx
│   │   ├── Table.tsx
│   │   ├── Badges/
│   │   │   ├── StatusBadge.tsx
│   │   │   └── PriorityBadge.tsx
│   │   ├── RevisionButton.tsx
│   │   ├── Timer.tsx
│   │   ├── Checklist.tsx
│   │   ├── ExamComponents/
│   │   │   ├── ExamTable.tsx
│   │   │   ├── VerifyBanner.tsx
│   │   │   ├── TierCompare.tsx
│   │   │   ├── PostCard.tsx
│   │   │   ├── PostTable.tsx
│   │   │   ├── DifficultyBar.tsx
│   │   │   ├── WeightageChart.tsx
│   │   │   └── ExamTimeline.tsx
│   │   └── MDXComponents.tsx          # Global registration
│   ├── pages/
│   │   ├── index.tsx                  # Home page
│   │   ├── notes.tsx                  # Master index
│   │   ├── progress.tsx               # Dashboard
│   │   ├── formulas.tsx               # Formula sheets
│   │   ├── shortcuts.tsx              # Tricks collection
│   │   ├── pyq.tsx                    # PYQ bank
│   │   ├── roadmap.tsx                # Interactive timeline
│   │   ├── mock-analysis.tsx          # Mock tracker
│   │   ├── error-notebook.tsx         # Mistake log
│   │   ├── weekly-tracker.tsx         # Weekly checklist
│   │   └── exam/
│   │       ├── index.tsx              # Exam hub landing
│   │       ├── overview.tsx
│   │       ├── tier-1.tsx
│   │       ├── tier-2.tsx
│   │       ├── marking-scheme.tsx
│   │       ├── timing.tsx
│   │       ├── difficulty.tsx
│   │       ├── weightage.tsx
│   │       ├── qualifying-and-cutoffs.tsx
│   │       ├── eligibility.tsx
│   │       ├── posts.tsx
│   │       ├── syllabus.tsx
│   │       ├── selection-process.tsx
│   │       ├── normalisation-and-results.tsx
│   │       ├── exam-day.tsx
│   │       ├── important-dates.tsx
│   │       ├── skill-test.tsx
│   │       └── tools.tsx              # All calculators
│   ├── lib/
│   │   ├── storage.ts                 # localStorage service
│   │   ├── validators.ts              # Frontmatter validation
│   │   └── utils.ts                   # Shared utilities
│   ├── data/
│   │   ├── exam.ts                    # Exam data (single source)
│   │   └── posts.ts                   # SSC CGL posts data
│   ├── types/
│   │   ├── frontmatter.ts
│   │   ├── exam.ts
│   │   ├── storage.ts
│   │   └── components.ts
│   ├── css/
│   │   └── custom.css                 # Theme overrides
│   └── plugins/
│       └── docusaurus-plugin-aggregate/  # Custom plugin
│           └── index.ts
├── static/
│   ├── img/
│   │   └── logo.svg
│   └── fonts/
│       └── NotoSansDevanagari/
├── scripts/
│   ├── new-note.ts                    # Note scaffolding
│   ├── validate-frontmatter.ts        # Build-time validation
│   └── generate-seed-content.ts       # Seed note generator
├── tests/
│   ├── components/
│   ├── lib/
│   └── validators/
├── docusaurus.config.ts
├── sidebars.ts
├── tsconfig.json
├── package.json
├── pnpm-lock.yaml
├── .eslintrc.js
├── .prettierrc
├── README.md
├── CONTRIBUTING-NOTES.md
├── REQUIREMENTS.md
└── DESIGN.md
```

## 2. Data Architecture

### 2.1 Frontmatter Type Definition

```typescript
// src/types/frontmatter.ts

export type Subject = "quant" | "reasoning" | "english" | "gk" | "computer" | "strategy";

export type Priority = "A" | "B" | "C";

export type Difficulty = "easy" | "medium" | "hard";

export type Status = "not-started" | "learning" | "revised" | "mastered";

export interface NoteFrontmatter {
  title: string;
  description: string;
  subject: Subject;
  topic: string;
  tier: number[];        // [1] or [2] or [1, 2]
  priority: Priority;
  difficulty: Difficulty;
  status: Status;
  tags?: string[];
  lastRevised?: string;  // YYYY-MM-DD
}
```

### 2.2 Exam Data Structure

```typescript
// src/types/exam.ts

export type DataStatus = "verified" | "estimate" | "to-confirm";

export interface DataSource {
  source: string;          // URL or "SSC notification 2026"
  lastVerified: string;    // ISO date
  status: DataStatus;
}

export interface Section {
  name: string;
  questions: number;
  marks: number;
  time?: number;           // minutes
  qualifying?: boolean;
}

export interface Paper {
  name: string;
  sections: Section[];
  totalQuestions: number;
  totalMarks: number;
  totalTime: number;       // minutes
  positiveMarking: number;
  negativeMarking: number;
  ...DataSource;
}

export interface Tier1Data extends Paper {
  sectionalTiming: boolean;
  sectionalTime?: number;
}

export interface Tier2Data {
  paperI: Paper;
  paperII?: Paper;
  paperIII?: Paper;
  ...DataSource;
}

export interface Post {
  name: string;
  group: "B" | "C";
  payLevel: number;
  department: string;
  jobProfile: string;
  requiredPapers: string[];
  requiredTests?: string[];
  extraRequirements?: string;
  ...DataSource;
}

export interface Cutoff {
  year: number;
  post: string;
  category: string;        // UR, OBC, SC, ST, EWS, etc.
  tier: 1 | 2;
  cutoffMarks: number;
  ...DataSource;
}

export interface TopicWeightage {
  subject: Subject;
  topic: string;
  tier: 1 | 2;
  questionsCount: number;  // Approximate
  ...DataSource;
}

export interface DifficultyAnalysis {
  section: string;
  tier: 1 | 2;
  difficulty: "Easy" | "Moderate" | "Hard";
  qualitativeNote: string;
  myPerceivedDifficulty?: "Easy" | "Moderate" | "Hard";
  ...DataSource;
}

export interface ImportantDate {
  event: string;
  date: string;            // YYYY-MM-DD or "TBA"
  cycle: number;           // 2024, 2025, 2026, 2027
  ...DataSource;
}

// Main exam data object
export interface ExamData {
  tier1: Tier1Data;
  tier2: Tier2Data;
  posts: Post[];
  cutoffs: Cutoff[];
  weightages: TopicWeightage[];
  difficulties: DifficultyAnalysis[];
  importantDates: ImportantDate[];
  eligibility: {
    education: string;
    ageMin: number;
    ageMax: number;        // varies by post
    nationality: string;
    attemptsLimit: number | null;
    applicationFee: number;
    feeExemptions: string[];
    ...DataSource;
  };
  skillTests: {
    DEST: {
      fullName: string;
      speed: string;
      duration: number;
      posts: string[];
      ...DataSource;
    };
    CPT: {
      fullName: string;
      tasks: string[];
      duration: number;
      posts: string[];
      ...DataSource;
    };
  };
}
```

### 2.3 localStorage Schema

```typescript
// src/types/storage.ts

export interface StorageSchema {
  version: number;         // For migration

  // Note progress
  noteProgress: Record<string, {  // key: note file path
    status: Status;
    lastRevised: string | null;
  }>;

  // Quiz scores
  quizScores: Record<string, {    // key: quiz ID
    attempts: number;
    correct: number;
    total: number;
    lastAttempt: string;
  }>;

  // Flashcard states
  flashcards: Record<string, {    // key: flashcard ID
    knows: boolean;
    nextReview: string | null;    // ISO date
    reviewCount: number;
  }>;

  // Mock test logs
  mockTests: Array<{
    id: string;
    date: string;
    platform: string;
    tier: 1 | 2;
    sections: Record<string, {
      correct: number;
      wrong: number;
      unattempted: number;
      accuracy: number;
      timeTaken: number;
    }>;
    totalScore: number;
    totalAccuracy: number;
  }>;

  // Error notebook
  errors: Array<{
    id: string;
    date: string;
    subject: Subject;
    topic: string;
    description: string;
    reasonCode: "Concept" | "Calculation" | "Time" | "Guess" | "Memory" | "Misread";
    revisitAfterDays: number;
    revisitDate: string;
    resolved: boolean;
  }>;

  // Roadmap milestones
  roadmap: Record<string, boolean>;  // key: milestone ID, value: completed

  // Weekly tracker
  weeklyTracker: {
    weekStart: string;     // ISO date (Monday)
    tasks: Record<string, boolean>;
  };

  // User preferences
  preferences: {
    theme: "light" | "dark" | "auto";
    lastVisitedNote: string | null;
    examDate: string;      // YYYY-MM-DD
    myPerceivedDifficulties: Record<string, Difficulty>;
  };
}
```

## 3. Component Design

### 3.1 Core MDX Components

#### Callout
```typescript
interface CalloutProps {
  type: "tip" | "warning" | "important" | "exam-alert";
  children: React.ReactNode;
}
```

**Styling:**
- Icon based on type (💡 tip, ⚠️ warning, ❗ important, 🎯 exam-alert)
- Colored left border and background
- Rounded corners, padding

#### FormulaBox
```typescript
interface FormulaBoxProps {
  title: string;
  children: React.ReactNode;  // KaTeX content
}
```

**Features:**
- Copy button (copy LaTeX source)
- Rendered KaTeX
- Collectable by `/formulas` page (uses React Context or data attribute)

#### PYQ
```typescript
interface PYQProps {
  year: number;
  exam: string;
  tier: 1 | 2;
  shift?: string;
  topic: string;
  children: React.ReactNode;  // Question, Answer, Explanation
}
```

**Structure:**
```mdx
<PYQ year={2023} exam="SSC CGL" tier={1} topic="percentage">
**Question:** If 20% of a number is 50, what is 30% of that number?

<details>
<summary>Answer</summary>
75

**Explanation:**
Let the number be x.
20% of x = 50
0.2x = 50
x = 250

30% of 250 = 0.3 × 250 = 75
</details>
</PYQ>
```

**Features:**
- Collapsible answer (use `<details>`)
- Collectable by `/pyq` page

#### Quiz and MCQ
```typescript
interface QuizProps {
  id: string;
  title?: string;
  children: React.ReactNode;  // MCQ components
}

interface MCQProps {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}
```

**Features:**
- Radio buttons for options
- Submit button
- Instant feedback (correct/wrong)
- Explanation shown after submit
- Score tracked in localStorage

#### Flashcard & FlashcardDeck
```typescript
interface FlashcardProps {
  id: string;
  front: React.ReactNode;
  back: React.ReactNode;
}

interface FlashcardDeckProps {
  id: string;
  children: React.ReactNode;  // Flashcard components
}
```

**Features:**
- Click to flip
- "Know" / "Don't Know" buttons
- Next review date calculated (spaced repetition simple: +1 day, +3 days, +7 days)
- State saved in localStorage

### 3.2 Exam Components

#### ExamTable
```typescript
interface ExamTableProps {
  data: Array<Record<string, any>>;
  columns: Array<{ key: string; label: string }>;
  source?: string;
  lastVerified?: string;
  status?: DataStatus;
}
```

**Features:**
- Status badge (Verified ✓, Estimate ~, To Confirm ?)
- Source link (external icon)
- Responsive horizontal scroll
- Accessible (scope, caption)

#### VerifyBanner
```typescript
interface VerifyBannerProps {
  message?: string;
}
```

**Default message:** "The 2027 notification is not out yet. This page follows the 2026 pattern. Always verify at ssc.gov.in."

**Styling:**
- Warning color (yellow/orange)
- Icon (⚠️)
- Dismissible (store in localStorage)

#### TierCompare
```typescript
interface TierCompareProps {
  tier1Data: Tier1Data;
  tier2Data: Tier2Data;
}
```

**Display:** Side-by-side table comparing:
- Questions, Marks, Time
- Negative marking
- Difficulty
- Purpose (shortlisting vs merit)

### 3.3 Interactive Tools (Exam Calculators)

All in `/exam/tools` page:

#### Tier1ScoreCalculator
```typescript
interface Tier1ScoreInput {
  sections: Record<string, { correct: number; wrong: number }>;
}

interface Tier1ScoreOutput {
  sections: Record<string, { marks: number; accuracy: number }>;
  totalMarks: number;
  totalAccuracy: number;
  comparisonToTarget?: string;
}
```

#### Tier2ScoreCalculator
Similar structure with +3/-1 marking.

#### GuessDecisionHelper
```typescript
interface GuessInput {
  paper: "tier1" | "tier2";
  optionsEliminated: 0 | 1 | 2;
}

interface GuessOutput {
  expectedValue: number;
  recommendation: "Guess" | "Skip";
  reasoning: string;
}
```

**Logic:**
- Tier 1: +2/-0.5
  - 4 options (0 eliminated): EV = (1/4 × 2) - (3/4 × 0.5) = 0.5 - 0.375 = 0.125 → Guess
  - 3 options (1 eliminated): EV = (1/3 × 2) - (2/3 × 0.5) = 0.667 - 0.333 = 0.334 → Guess
  - 2 options (2 eliminated): EV = (1/2 × 2) - (1/2 × 0.5) = 1 - 0.25 = 0.75 → Guess
- Tier 2: +3/-1
  - 4 options: EV = (1/4 × 3) - (3/4 × 1) = 0.75 - 0.75 = 0 → Skip
  - 3 options: EV = (1/3 × 3) - (2/3 × 1) = 1 - 0.667 = 0.333 → Guess
  - 2 options: EV = (1/2 × 3) - (1/2 × 1) = 1.5 - 0.5 = 1 → Guess

## 4. Plugin Design: Aggregate Data Plugin

### 4.1 Purpose
Generate pages (`/notes`, `/formulas`, `/shortcuts`, `/pyq`) by aggregating data from all MDX files.

### 4.2 Implementation Approach

**Docusaurus Lifecycle Hook:** `contentLoaded`

```typescript
// src/plugins/docusaurus-plugin-aggregate/index.ts

import type { Plugin } from '@docusaurus/types';

export default function pluginAggregate(): Plugin {
  return {
    name: 'docusaurus-plugin-aggregate',

    async contentLoaded({ content, actions }) {
      const { createData, addRoute } = actions;

      // 1. Scan all MDX files in docs/
      // 2. Parse frontmatter
      // 3. Extract <FormulaBox>, <Trick>, <PYQ> components
      // 4. Create JSON data files
      // 5. Add routes for /notes, /formulas, /shortcuts, /pyq

      // Example:
      const notesData = await gatherAllNotes();
      const notesDataPath = await createData('notes.json', JSON.stringify(notesData));

      addRoute({
        path: '/notes',
        component: '@site/src/pages/notes.tsx',
        exact: true,
        modules: {
          notesData: notesDataPath,
        },
      });

      // Similar for /formulas, /shortcuts, /pyq
    },
  };
}
```

### 4.3 Data Collection Strategy

**For `/notes`:**
- Read all MDX files
- Extract frontmatter
- Build array of note metadata

**For `/formulas`:**
- Parse MDX AST
- Find `<FormulaBox>` components
- Extract `title` prop and children (KaTeX content)
- Group by subject and topic

**For `/shortcuts`:**
- Find `<Trick>` components
- Extract `title` and children

**For `/pyq`:**
- Find `<PYQ>` components
- Extract props: year, exam, tier, topic
- Extract question content

**Libraries:**
- `gray-matter`: parse frontmatter
- `@mdx-js/mdx` or `unified` + `remark-parse`: parse MDX AST
- `glob` or `fast-glob`: find all .mdx files

## 5. Page Design

### 5.1 Home Page (`/`)

**Layout:**

```
┌─────────────────────────────────────────────┐
│  Hero: SSC CGL 2027 Countdown + CTA         │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│  What Changed in 2026 (Callout)             │
└─────────────────────────────────────────────┘
┌──────────┬──────────┬──────────┬──────────┐
│  Quant   │ Reasoning│  English │   GK     │
│  [60%]   │  [40%]   │  [70%]   │  [30%]   │
└──────────┴──────────┴──────────┴──────────┘
┌──────────┬──────────┐
│ Computer │ Strategy │
│  [50%]   │  [80%]   │
└──────────┴──────────┘
┌─────────────────────────────────────────────┐
│  Continue: "Percentage - Profit and Loss"   │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│  Today's Revision (5 notes)                 │
│  • Profit and Loss                          │
│  • Blood Relations                          │
│  • ...                                      │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│  Quick Links: Progress | PYQ | Formulas     │
│               Shortcuts | Current Affairs   │
└─────────────────────────────────────────────┘
┌──────────┬──────────┬──────────┬──────────┐
│ Tier 1   │  Tier 2  │Qualifying│ Notif.   │
│ 100Q     │ 6 Modules│ Computer │ Expected │
│ 200M     │ 450M     │ Skill    │ Jan 2027 │
│ 60min    │ ~2.5h    │          │          │
│ -0.5     │ -1       │          │          │
└──────────┴──────────┴──────────┴──────────┘
```

**Components:**
- Countdown Timer (use `react-countdown` or custom)
- Progress Rings (use `recharts` PieChart or CSS conic-gradient)
- Last visited note (from localStorage)
- Revision list (compute from lastRevised dates)

### 5.2 `/notes` - Master Index

**Features:**
- Search box (filters by title, description, tags)
- Multi-select filters:
  - Subject (all subjects)
  - Topic (dynamic based on subject)
  - Tier (1, 2, both)
  - Priority (A, B, C)
  - Difficulty (easy, medium, hard)
  - Status (not-started, learning, revised, mastered)
  - Tags
- Table view:
  - Columns: Title, Subject, Topic, Tier, Priority, Difficulty, Status, Last Revised
  - Sortable by each column
  - Click row to navigate to note
- Card view toggle

### 5.3 `/progress` - Dashboard

**Sections:**

1. **Status Distribution (Pie Charts per Subject)**
   - 6 pie charts (one per subject)
   - Segments: not-started, learning, revised, mastered
   - Percentages

2. **Syllabus Coverage Heatmap**
   - Grid: subjects (rows) × topics (columns)
   - Color intensity: 0% (gray) → 100% (green)

3. **Revision Due List**
   - Notes where `lastRevised` is null or > 14 days ago
   - Table: Title, Subject, Topic, Last Revised, Days Overdue
   - "Mark Revised" button inline

4. **Weekly Activity Summary**
   - Last 7 days: how many notes studied, revised, quizzes taken
   - Line chart

5. **Export/Import Buttons**
   - Export localStorage as JSON file (download)
   - Import JSON file (upload, validate, merge/replace options)

### 5.4 `/formulas` - Formula Sheets

**Layout:**
- Accordion or tabs by subject
- Within each subject, group by topic
- Each formula in a card:
  - Title
  - KaTeX-rendered formula
  - Copy button
  - Link to source note

### 5.5 `/pyq` - Previous Year Questions Bank

**Features:**
- Filters: year, tier, subject, topic, exam
- Table view:
  - Columns: Year, Exam, Tier, Shift, Topic, Question (truncated)
  - Expandable rows showing full question, answer, explanation
- Pagination or infinite scroll

### 5.6 `/exam/tools` - Calculators Page

**Layout:** Tabs or sections for each tool:

1. Tier 1 Score Calculator
2. Tier 2 Score Calculator
3. Guess Decision Helper
4. Time-per-Question Planner
5. Cut-off Gap Tool
6. Attempt Strategy Planner

Each tool:
- Form inputs
- Calculate button
- Results display (table or cards)
- Reset button

### 5.7 `/mock-analysis` - Mock Test Tracker

**Features:**

1. **Add Mock Form:**
   - Date (date picker)
   - Platform (text input)
   - Tier (1 or 2)
   - For each section:
     - Correct, Wrong, Unattempted
     - Time taken
   - Auto-calculate: score, accuracy per section and total

2. **Mock List:**
   - Table: Date, Platform, Tier, Total Score, Accuracy
   - Edit/Delete buttons

3. **Charts:**
   - Score trend (line chart: date vs total score)
   - Section accuracy (bar chart: sections vs accuracy %)

4. **Export/Import:** JSON download/upload

**Library:** `recharts` for charts

### 5.8 `/error-notebook` - Mistake Log

**Features:**

1. **Add Mistake Form:**
   - Date (auto-filled, editable)
   - Subject (dropdown)
   - Topic (dropdown, filtered by subject)
   - Description (textarea)
   - Reason Code (dropdown: Concept, Calculation, Time, Guess, Memory, Misread)
   - Revisit after (number input, default 7 days)

2. **Mistake List:**
   - Filters: reason code, subject, topic, resolved (yes/no)
   - Table: Date, Subject, Topic, Reason, Revisit Date, Resolved
   - "Mark Resolved" button

3. **Statistics:**
   - Pie chart: reason code distribution
   - Bar chart: mistakes per subject

## 6. Styling and Theme Design

### 6.1 Color Palette

**Light Mode:**
- Primary: #2563eb (blue)
- Secondary: #10b981 (green, for success)
- Warning: #f59e0b (amber)
- Danger: #ef4444 (red)
- Background: #ffffff
- Surface: #f9fafb
- Text: #111827
- Text secondary: #6b7280
- Border: #e5e7eb

**Dark Mode:**
- Primary: #3b82f6
- Secondary: #34d399
- Warning: #fbbf24
- Danger: #f87171
- Background: #111827
- Surface: #1f2937
- Text: #f9fafb
- Text secondary: #9ca3af
- Border: #374151

**Accent color for exam-prep aesthetic:** Orange (#f97316) for highlights, badges

### 6.2 Typography

**Fonts:**
- Body: system font stack (San Francisco, Segoe UI, Roboto, Helvetica, Arial)
- Monospace: "Fira Code", "Cascadia Code", "SF Mono", monospace
- Hindi: "Noto Sans Devanagari", sans-serif (loaded via Google Fonts or locally)

**Sizes:**
- Body: 16px (1rem) on mobile, 18px on desktop
- H1: 2.5rem
- H2: 2rem
- H3: 1.5rem
- H4: 1.25rem
- Code: 0.875rem

### 6.3 Spacing
- Base unit: 0.25rem (4px)
- Use multiples: 0.5rem, 1rem, 1.5rem, 2rem, 3rem, 4rem

### 6.4 Components Styling

**Buttons:**
- Primary: filled with primary color
- Secondary: outlined
- Sizes: small (0.75rem padding), medium (1rem), large (1.25rem)
- Rounded: 0.375rem border-radius

**Cards:**
- Background: surface color
- Border: 1px border color
- Shadow: subtle (0 1px 3px rgba(0,0,0,0.1))
- Padding: 1.5rem
- Rounded: 0.5rem

**Badges:**
- Small pill shape
- Color-coded by type (status, priority, difficulty)

### 6.5 Responsive Design

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: ≥ 1024px

**Mobile-first approach:**
- Stack sections vertically on mobile
- Hide sidebar on mobile (hamburger menu)
- Horizontal scroll for tables
- Larger touch targets (min 44×44px)

### 6.6 Print Styles

```css
@media print {
  nav, aside, footer, .no-print {
    display: none;
  }

  body {
    font-size: 12pt;
    color: #000;
    background: #fff;
  }

  h1, h2, h3 {
    page-break-after: avoid;
  }

  pre, blockquote {
    page-break-inside: avoid;
  }

  /* Print formulas cleanly */
  .formula-box {
    border: 1px solid #000;
    padding: 0.5rem;
  }
}
```

## 7. Build and Deployment Architecture

### 7.1 Build Process

```mermaid
graph LR
    A[Source MDX] --> B[Frontmatter Validation]
    B --> C[MDX Compilation]
    C --> D[Aggregate Plugin]
    D --> E[React Components]
    E --> F[Webpack Bundle]
    F --> G[Static HTML]
    G --> H[Service Worker]
    H --> I[Deployable Build]
```

### 7.2 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - uses: pnpm/action-setup@v2
        with:
          version: 8

      - uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Lint
        run: pnpm lint

      - name: Test
        run: pnpm test

      - name: Build
        run: pnpm build

      - name: Deploy to GitHub Pages
        if: github.ref == 'refs/heads/main'
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

### 7.3 Vercel Configuration

```json
// vercel.json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "build",
  "installCommand": "pnpm install",
  "framework": "docusaurus"
}
```

### 7.4 Netlify Configuration

```toml
# netlify.toml
[build]
  command = "pnpm build"
  publish = "build"

[[plugins]]
  package = "@netlify/plugin-lighthouse"
```

## 8. Testing Strategy

### 8.1 Unit Tests

**Coverage targets:**
- Storage service: 100%
- Validators: 100%
- Utility functions: 90%
- Components: 80%

**Test structure:**
```
tests/
├── lib/
│   ├── storage.test.ts
│   ├── validators.test.ts
│   └── utils.test.ts
├── components/
│   ├── Quiz.test.tsx
│   ├── Flashcard.test.tsx
│   ├── RevisionButton.test.tsx
│   ├── Timer.test.tsx
│   └── Checklist.test.tsx
└── calculators/
    ├── Tier1Calculator.test.ts
    ├── Tier2Calculator.test.ts
    └── GuessHelper.test.ts
```

**Testing library stack:**
- `vitest` (test runner)
- `@testing-library/react` (component testing)
- `@testing-library/user-event` (user interactions)
- `@testing-library/jest-dom` (matchers)

**Example test:**
```typescript
// tests/components/Quiz.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Quiz, MCQ } from '@site/src/components/Quiz';

describe('Quiz component', () => {
  it('shows feedback after selecting an answer', () => {
    render(
      <Quiz id="test-quiz">
        <MCQ
          id="q1"
          question="What is 2 + 2?"
          options={["3", "4", "5", "6"]}
          correctIndex={1}
        />
      </Quiz>
    );

    const option = screen.getByLabelText("4");
    fireEvent.click(option);

    const submitBtn = screen.getByText("Submit");
    fireEvent.click(submitBtn);

    expect(screen.getByText(/correct/i)).toBeInTheDocument();
  });
});
```

### 8.2 Build-time Validation Tests

```typescript
// scripts/validate-frontmatter.ts
import { validateNoteFrontmatter } from './validators';
import glob from 'fast-glob';
import matter from 'gray-matter';

async function validateAllNotes() {
  const files = await glob('docs/**/*.mdx');

  for (const file of files) {
    const content = await fs.readFile(file, 'utf-8');
    const { data } = matter(content);

    try {
      validateNoteFrontmatter(data, file);
    } catch (error) {
      console.error(`❌ Validation failed for ${file}:`, error.message);
      process.exit(1);
    }
  }

  console.log(`✅ All ${files.length} notes validated successfully`);
}
```

Run in `package.json`:
```json
{
  "scripts": {
    "validate": "tsx scripts/validate-frontmatter.ts",
    "prebuild": "pnpm validate"
  }
}
```

### 8.3 E2E Testing (Optional, Post-V1)

**Tool:** Playwright

**Test scenarios:**
- Home page loads and countdown displays
- Search works (Hindi + English)
- Note navigation and TOC links work
- Quiz submission and scoring
- Flashcard flip and state persistence
- Mock test form submission
- LocalStorage export/import

## 9. Performance Optimization

### 9.1 Code Splitting
- Lazy load heavy components (charts, calculators)
- Dynamic imports for exam tools

```typescript
const Tier1Calculator = React.lazy(() => import('./Tier1Calculator'));
```

### 9.2 Image Optimization
- Use WebP format with fallbacks
- Lazy loading images (`loading="lazy"`)
- Responsive images with `srcset`

### 9.3 Service Worker (PWA)
- Precache static assets
- Runtime caching for docs
- Offline fallback page

### 9.4 Bundle Analysis
- Run `pnpm build` with `--bundle-analyzer`
- Identify large dependencies
- Consider alternatives (e.g., `date-fns` over `moment`)

## 10. Accessibility Checklist

- [ ] Semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`)
- [ ] Skip to main content link
- [ ] All images have `alt` text
- [ ] Form inputs have associated `<label>`
- [ ] Buttons have descriptive text (not just icons)
- [ ] Focus visible styles (outline)
- [ ] Color contrast ≥ 4.5:1 for text, ≥ 3:1 for large text
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] ARIA labels for icon-only buttons
- [ ] `aria-expanded` for collapsible sections
- [ ] `role="status"` for live regions (quiz feedback, timer)
- [ ] Table headers with `scope` attribute
- [ ] Landmarks (`role="navigation"`, etc., or use semantic HTML)

## 11. Open Design Decisions

### 11.1 Chart Library
**Options:**
1. **recharts** (Recommended)
   - Pros: React-first, composable, good docs
   - Cons: Bundle size ~100KB
2. **victory**
   - Pros: Powerful, animated
   - Cons: Larger bundle, steeper learning curve
3. **nivo**
   - Pros: Beautiful defaults, responsive
   - Cons: Less flexible

**Recommendation:** recharts for simplicity and size.

### 11.2 Current Affairs Structure
**Options:**
1. **Separate docs instance** (recommended)
   - Pros: Same navigation pattern, versioned
   - Cons: Slightly more config
2. **Blog plugin**
   - Pros: RSS feed, tags built-in
   - Cons: Different navigation UX

**Recommendation:** Separate docs instance for consistency.

### 11.3 Roadmap Timeline Component
**Options:**
1. **Mermaid gantt diagram**
   - Pros: Code-based, easy to edit
   - Cons: Limited interactivity
2. **Custom React component**
   - Pros: Fully interactive (checkboxes, progress bars)
   - Cons: More dev time

**Recommendation:** Custom React component for better UX.

### 11.4 Computer Topic Breakdown
**Proposed structure:**
```
computer/
├── fundamentals/
│   ├── basics.mdx
│   └── generation-classification.mdx
├── hardware/
│   ├── components.mdx
│   └── input-output.mdx
├── software/
│   ├── os.mdx
│   ├── programming-languages.mdx
│   └── dbms-basics.mdx
├── networking/
│   ├── networks-basics.mdx
│   └── internet-protocols.mdx
├── internet/
│   ├── www-email.mdx
│   └── browsers-search-engines.mdx
├── security/
│   ├── threats-antivirus.mdx
│   └── encryption-basics.mdx
├── ms-office/
│   ├── word.mdx
│   ├── excel.mdx
│   └── powerpoint.mdx
└── dest-cpt/
    ├── dest-overview.mdx
    └── cpt-overview.mdx
```

## 12. Implementation Phases

### Phase 1: Foundation (Week 1)
- Docusaurus scaffold
- TypeScript config (strict mode)
- Multiple docs instances setup
- Basic theming (colors, fonts)
- Storage service skeleton
- Validators

### Phase 2: Content Structure (Week 1-2)
- Folder tree with `_category_.json`
- Note scaffolding script
- Frontmatter validation build hook
- Exam data structure (`src/data/exam.ts`)

### Phase 3: MDX Components (Week 2)
- All 13 core components
- Component tests
- Global registration (swizzle MDXComponents)

### Phase 4: Aggregate Plugin & Pages (Week 2-3)
- Custom plugin for `/notes`, `/formulas`, `/shortcuts`, `/pyq`
- Page implementations with filters and search

### Phase 5: Exam Hub (Week 3)
- All 16 exam pages
- Exam components
- 6 calculators with tests
- Exam data population (Tier 1, Tier 2, posts, etc.)

### Phase 6: Progress & Tools (Week 3-4)
- `/progress` dashboard with charts
- `/mock-analysis` with recharts
- `/error-notebook`
- `/weekly-tracker`
- `/roadmap` interactive timeline

### Phase 7: Home & Polish (Week 4)
- Home page with all sections
- Countdown timer
- Subject progress cards
- Last visited note logic
- Dark mode polish

### Phase 8: Seed Content (Week 4-5)
- Write seed notes for all topics
- Realistic SSC content
- Formulas, examples, PYQs

### Phase 9: Testing & CI (Week 5)
- Complete unit test suite
- GitHub Actions workflow
- Lighthouse audit and fixes

### Phase 10: Documentation & Launch (Week 5)
- README
- CONTRIBUTING-NOTES.md
- Final review
- Deploy to GitHub Pages

## 13. Success Metrics

### 13.1 Technical Metrics
- Lighthouse Performance: ≥ 90
- Lighthouse Accessibility: ≥ 90
- Build time: < 2 minutes
- Test coverage: ≥ 80%
- TypeScript strict: 0 errors
- Bundle size (main): < 300KB (gzipped)

### 13.2 Content Metrics
- Total notes: ≥ 50 (seed content)
- Notes per subject: ≥ 5
- Formulas: ≥ 100
- PYQs: ≥ 50

### 13.3 Usability Metrics (Self-assessment)
- Time to add new note: < 2 minutes
- Search response time: < 1 second
- Mobile usability: fully functional
- Offline capability: all notes accessible

---

**Next Steps:**
1. Review and approve this design document
2. Create detailed task breakdown (TASKS.md)
3. Begin Phase 1 implementation

**Questions for Approval:**
- [ ] Architecture and folder structure approved?
- [ ] Data models (frontmatter, exam data, storage) approved?
- [ ] Component list and designs approved?
- [ ] Page layouts and features approved?
- [ ] Testing strategy approved?
- [ ] Implementation phases timeline acceptable?
- [ ] Any additional requirements or changes needed?
