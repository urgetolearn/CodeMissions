# CodeMissions

Learn coding by solving real engineering problems.

CodeMissions is a Duolingo-inspired programming platform where users gain XP through two loops:

- Fundamentals quiz games (click to answer)
- Engineering simulator missions (write and debug code)

## Product Pitch

CodeMissions blends game loops with software engineering workflows:

- Realistic missions: debug auth bugs, integrate APIs, optimize performance
- In-browser coding with Monaco editor
- Auto-validation with mission-specific test runners
- XP, levels, progress tracking, and leaderboard

## MVP Features

- Mission-based learning system with beginner-to-advanced paths
- Clickable fundamentals quiz missions
- Monaco editor with run button and test output
- Automated pass/fail checks and feedback
- Reference solution reveal for coding missions
- XP points, progress bar, level system
- Hacker-style dark UI
- Landing page, dashboard, mission workspace, results screen

## Tech Stack

- Frontend: Next.js (App Router), React, Tailwind CSS, Monaco Editor
- Backend: Node.js, Express, reusable mission validation engine
- Storage: in-memory progress store + shared JSON mission config

## Project Structure

```txt
.
|-- apps
|   |-- api
|   |   |-- src
|   |   |   |-- data
|   |   |   |   `-- missions.js
|   |   |   |-- engine
|   |   |   |   |-- sandbox.js
|   |   |   |   `-- validators.js
|   |   |   |-- routes
|   |   |   |   |-- meta.js
|   |   |   |   `-- missions.js
|   |   |   |-- store
|   |   |   |   `-- progressStore.js
|   |   |   `-- server.js
|   |   `-- package.json
|   `-- web
|       |-- app
|       |   |-- dashboard/page.jsx
|       |   |-- missions/[id]/page.jsx
|       |   |-- results/[id]/page.jsx
|       |   |-- globals.css
|       |   |-- layout.jsx
|       |   `-- page.jsx
|       |-- components
|       |   |-- Header.jsx
|       |   |-- Leaderboard.jsx
|       |   |-- MissionCard.jsx
|       |   |-- MissionWorkspace.jsx
|       |   |-- QuizMissionWorkspace.jsx
|       |   `-- ProgressCard.jsx
|       |-- lib/api.js
|       `-- package.json
|-- shared
|   `-- missions.json
`-- README.md
```

## Mission Engine Design

`shared/missions.json` contains mission metadata and supports both mission types:

- `quiz`: question, options, correct answer validation
- `code`: starter code, validator key, reference solution

Backend architecture:

- `routes/missions.js`: fetch mission config + execute run requests
- `engine/sandbox.js`: executes user code in VM context and measures runtime
- `engine/validators.js`: mission-specific test logic and scoring
- `store/progressStore.js`: XP/level completion tracking and leaderboard

## Included Missions

Fundamentals game arena:

1. Data Types Blitz
2. HTTP Status Match
3. Big-O Quick Check

Engineering simulator:

1. Debug Broken Login
2. Fix Cart Total Bug
3. API Integration
4. Performance Optimization

## Setup

Requirements:

- Node.js 20+
- npm 10+

Install dependencies:

```bash
npm install
```

Run both apps:

```bash
npm run dev
```

Services:

- Web: `http://localhost:3000`
- API: `http://localhost:4000`

## API Endpoints

- `GET /health`
- `GET /api/missions`
- `GET /api/missions/:id`
- `POST /api/missions/:id/run`
- `GET /api/meta/progress`
- `GET /api/meta/leaderboard`

## Production Notes

- Mission execution uses `vm` sandboxing and strict payload validation (`zod`)
- Frontend consumes backend via `NEXT_PUBLIC_API_BASE_URL` (defaults to localhost:4000)
- Current persistence is in-memory for hackathon speed; swap `progressStore` for DB in production

## Extra Scope Implemented

- Leaderboard
- Daily streak field in progress model
