# Arcade Atlas — Unity Game Hub

Arcade Atlas is a portfolio-ready frontend for discovering, launching, and tracking Unity games. It is designed to grow into a full-stack project with an ASP.NET Core API and a Unity WebGL game.

## What is included

- React + TypeScript + Vite frontend
- Responsive dark dashboard UI
- Overview, Discover, Leaderboard, and Profile screens
- Search and genre filtering
- Keyboard search shortcut (`Ctrl/Cmd + K` or `/`) and Escape-to-dismiss modal behavior
- Accessible navigation state, focus styling, live toast feedback, and responsive layout states
- Frontend case-study panel that makes the engineering decisions visible to reviewers
- Game launch modal with Unity WebGL integration boundary
- Playable Neon Drift browser build embedded in the WebGL slot (A/D or arrow keys)
- Score handoff from the embedded game back to the React leaderboard with local persistence
- Unity C# starter scripts for game sessions and score submission
- Responsive layout for desktop and mobile widths

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

Copy `.env.example` to `.env` when you want to point the hub at a hosted Unity build or a future C# API.

Create a production build with:

```bash
npm run build
```

## Unity next step

Read [`UNITY-INTEGRATION.md`](./UNITY-INTEGRATION.md). The current local demo is playable immediately; when Unity is available, build a Unity WebGL game and place its output in `public/unity/neon-drift/` to replace it. The frontend is currently powered by demo data so it works without a backend.

## Resume version

> Built a responsive Unity game discovery hub using React, TypeScript, and Vite, implementing game search, genre filtering, profile analytics, leaderboard views, and a Unity WebGL launch flow.

> Created Unity C# starter systems for score tracking and REST-based leaderboard submission, with a documented WebGL integration path for embedding playable builds.

> Added keyboard-first search, accessible navigation states, responsive mobile behavior, visible async feedback, and a frontend case-study surface to communicate product and implementation decisions.

## Suggested next features

1. Replace demo data with an ASP.NET Core API.
2. Add authentication and persisted user profiles.
3. Add a real Unity WebGL build and connect `LeaderboardClient.cs` to `/api/scores`.
4. Add component tests for search, filters, and score states.
