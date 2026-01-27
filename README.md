# Street-Ready

An interactive Excel and finance modeling training platform that gives finance students a competitive edge in recruiting through hands-on practice, real-world case studies, and automated feedback.

## Features

- **Real-world scenarios**: Practice exercises based on actual investment banking tasks
- **Instant grading**: Upload your Excel files and get immediate feedback
- **Detailed feedback**: See exactly which parts you got right and what needs improvement
- **Formula validation**: The grading system checks both your answers AND that you used proper formulas

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

## Exercise Structure

Each exercise includes:

1. **Student Instructions**: Scenario, tasks, assumptions, and tips
2. **Starter Template**: Pre-formatted Excel file with given data
3. **Grading Configuration**: Automated checks for cell values and formulas
4. **Answer Key**: Complete solution with formulas

## Current Exercises

### DCF Exercise 1: Revenue & EBITDA Projections

- **Scenario**: First-year analyst at Goldman Sachs creating projections for TechCo IPO
- **Skills**: Revenue forecasting, EBITDA calculation, formula-based modeling
- **Time Limit**: 30 minutes
- **Passing Score**: 70%

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Excel Processing**: xlsx library
- **Grading Engine**: Custom TypeScript implementation

## Adding New Exercises

1. Create a new exercise config in `src/data/exercises/`
2. Add the exercise template generator in `src/lib/excel-templates.ts`
3. Update the template route in `src/app/api/exercises/[id]/template/route.ts`

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   │   └── exercises/     # Exercise endpoints
│   ├── exercises/         # Exercise pages
│   └── page.tsx           # Home page
├── components/            # React components
├── data/                  # Exercise configurations
│   └── exercises/         # Individual exercise configs
├── lib/                   # Utilities
│   ├── grading-engine.ts  # Excel grading logic
│   └── excel-templates.ts # Template generators
└── types/                 # TypeScript types
```
