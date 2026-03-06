# Paradox Gantt Viewer

An interactive Gantt chart timeline application built with **Next.js 14+**, **TypeScript**, and **Tailwind CSS**. Visualise and manage event-planning tasks for *Paradox '26* — or any project of your own — directly in the browser. All data is stored client-side in `localStorage`; no backend required.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Importing & Exporting Data](#importing--exporting-data)
- [Deployment to Vercel](#deployment-to-vercel)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- **Default dataset** — Loads the Paradox '26 FR (Facilities & Resources) & Finance planning data on first run.
- **Interactive Gantt chart** — Built with [Mermaid.js](https://mermaid.js.org/) and a custom D3.js renderer; supports date-range zoom and click-to-edit.
- **Task tables** — One sortable, filterable table per department with auto-highlighted overdue rows.
- **Task management** — Add, edit, and delete tasks via a validated modal form (React Hook Form + Zod).
- **Auto-calculated countdown** — "Countdown from Today" is recalculated on every render using `date-fns`.
- **Import** — Upload CSV or JSON files to replace or merge task data.
- **Export** — Download the chart as PNG or SVG, or export task data as JSON/CSV.
- **Dark mode** — One-click toggle powered by `next-themes`.
- **Responsive** — Mobile-first layout with Tailwind CSS.
- **Accessibility** — ARIA labels on charts and tables; full keyboard navigation.
- **Persistent state** — Changes are saved to `localStorage` automatically.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 14+](https://nextjs.org/) (App Router) |
| UI Library | [React 18+](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) (strict mode) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Gantt / Charts | [Mermaid.js](https://mermaid.js.org/), [D3.js](https://d3js.org/) |
| State Management | [Zustand](https://zustand-demo.pmnd.rs/) |
| Forms & Validation | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Date Utilities | [date-fns](https://date-fns.org/) |
| CSV Parsing | [PapaParse](https://www.papaparse.com/) |
| Export | [html2canvas](https://html2canvas.hertzen.com/) |
| Notifications | [react-hot-toast](https://react-hot-toast.com/) |
| Theme Switching | [next-themes](https://github.com/pacocoursey/next-themes) |
| Linting/Formatting | ESLint + Prettier |

---

## Project Structure

```
.
├── app/
│   ├── edit/           # Full editor page (/edit route)
│   ├── globals.css     # Global styles & Tailwind base
│   ├── layout.tsx      # Root layout (Providers, fonts)
│   └── page.tsx        # Home dashboard (tables + Gantt)
├── components/
│   ├── ExportMenu.tsx  # PNG/SVG/CSV/JSON export menu
│   ├── GanttChart.tsx  # D3-based interactive Gantt
│   ├── ImportDialog.tsx# CSV/JSON import modal
│   ├── MermaidChart.tsx# Mermaid.js chart renderer
│   ├── Providers.tsx   # Theme & toast providers
│   ├── Sidebar.tsx     # Department navigation sidebar
│   ├── TaskModal.tsx   # Add/edit task form modal
│   ├── TaskTable.tsx   # Sortable, filterable task table
│   ├── ThemeToggle.tsx # Dark/light mode toggle button
│   └── TopBar.tsx      # Top navigation bar
├── hooks/
│   ├── useFilterSort.ts# Filter/sort state hook
│   └── useTasks.ts     # Zustand store for task data
├── lib/
│   ├── constants.ts    # Default Paradox '26 seed data
│   ├── export-utils.ts # PNG/SVG/CSV/JSON export helpers
│   ├── gantt-helpers.ts# Mermaid code generation
│   ├── import-utils.ts # CSV/JSON import parsers
│   ├── tasks.ts        # Date utils & task helpers
│   └── types.ts        # Shared TypeScript types
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js  # (if used separately)
├── tsconfig.json
└── vercel.json
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later (or your preferred package manager)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/soiboie/Gnatt-Chart-Timeline.git
cd Gnatt-Chart-Timeline

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app loads the default Paradox '26 dataset automatically.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server (Turbopack) |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Usage

### Dashboard

The home page (`/`) shows:

- **Sidebar** — Click a department name to filter the tables and chart to that department. Click *All* to see everything.
- **Task Tables** — One table per department. Columns: `#`, `Task`, `Department`, `Start`, `End`, `Countdown (Excel)`, `Countdown (Today)`. Click column headers to sort. Overdue tasks are highlighted in red.
- **Gantt Chart** — A visual timeline of all tasks, grouped by department. Drag the date-range slider below the chart to zoom in.

### Adding / Editing Tasks

1. Click **+ Add Task** in the top bar, or click the **pencil icon** on any row in a task table.
2. Fill in the form fields — the **End Date** must be after the **Start Date** (validated automatically).
3. Click **Save**. The Gantt chart and table update instantly. Changes are persisted to `localStorage`.

### Deleting Tasks

Click the **trash icon** on any table row. A confirmation toast appears.

---

## Importing & Exporting Data

### Import

Click **Import** in the top bar. You can upload:

- **CSV** — Must have the columns: `name`, `department`, `startDate`, `endDate`, `countdownFromExcel`.
- **JSON** — An array of task objects matching the same schema.

> **Note:** Importing replaces the current dataset. Use the export feature to back up your data first.

### Export

Click **Export** in the top bar to choose a format:

| Format | Description |
|---|---|
| **PNG** | Screenshot of the Gantt chart canvas |
| **SVG** | Vector export of the chart (scalable) |
| **JSON** | Full task dataset as a JSON file |
| **CSV** | Task dataset as a comma-separated values file |

---

## Deployment to Vercel

This project is pre-configured for zero-config deployment on [Vercel](https://vercel.com/).

### Option 1 — Vercel Dashboard (Recommended)

1. Push your code to GitHub (or fork this repo).
2. Log in to [vercel.com](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository. Vercel auto-detects Next.js and applies the correct build settings.
4. Click **Deploy**. Your app is live within seconds, and every `git push` to `main` triggers a new deployment automatically.

### Option 2 — Vercel CLI

```bash
# Install the Vercel CLI globally (if you haven't already)
npm install -g vercel

# Deploy to production
vercel --prod
```

Follow the interactive prompts. The CLI will use the `vercel.json` in this repo for framework configuration.

---

## Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/my-feature`.
3. Commit your changes: `git commit -m "feat: add my feature"`.
4. Push to the branch: `git push origin feature/my-feature`.
5. Open a pull request.

---

## License

This project is open-source. Feel free to use, modify, and distribute it.
