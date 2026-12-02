# MyWorkspaceAI public site

[Open the interactive demo](https://mwa-demo.duckdns.org)

MyWorkspaceAI is Michele Toppo’s independently developed personal workspace for coaching, media, communications and project work. This public site presents six interactive studio examples and the developer’s request for sponsored Claude Code access.

The site runs in the browser using synthetic records. The presentation, gallery and studio inspectors are React components in `src/components`. Feature descriptions and project notes are in `src/data/platformData.ts`.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The interactive examples use synthetic data in the browser.

```sh
npm run lint
npm run build
npm run preview
```
