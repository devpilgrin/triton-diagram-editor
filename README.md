# 🔱 Triton Diagram Editor

🇬🇧 English | 🇷🇺 [Русский](README.ru.md)

A diagram editor with auto-layout, a live Mermaid-like text syntax, and an AI agent (local and cloud models).

![Triton Diagram Editor](img/20260711_150642.png)

## Features

- **Canvas + code, always in sync** — the diagram and its text representation stay synchronized in both directions
- **Auto-layout**: hierarchical (ELK layered) and adaptive (ELK force), with switchable direction (top-to-bottom / bottom-to-top / left-to-right / right-to-left)
- **Node shapes**: rectangle, rounded, stadium, circle, diamond
- **Arrows**: forward, backward, bidirectional, inline labels, color, line style (solid / dashed / dash-dot)
- **Node customization**: color, position pinning (survives auto-layout recalculation)
- **Canvas themes** (5 presets)
- **Export** to PNG and SVG
- **AI agent**: generate a diagram from a text description — locally via LM Studio or in the cloud via DeepSeek
- **Localized UI** (Russian/English, RU/EN toggle in the toolbar) — color/style keywords in the text syntax are understood in both languages too
- Built-in diagram examples and syntax documentation, right inside the app

## Stack

- **apps/web** — React 19 + TypeScript + Vite, [@xyflow/react](https://reactflow.dev) (canvas), [elkjs](https://github.com/kieler/elkjs) (auto-layout), CodeMirror (text editor), zustand (state)
- **apps/server** — Node.js + Express, a proxy to AI providers (keys and URLs are never stored server-side — sent from the client with every request)

## Quick start

```bash
npm install
npm run dev
```

Starts the frontend on `http://localhost:5173` and the backend on `http://localhost:8787` together.

Frontend or backend only:

```bash
npm run dev:web
npm run dev:server
```

## AI agent

Settings live in the app, button 🤖 → ⚙️ (a separate settings window):

- **LM Studio** (local) — set the Base URL (defaults to `http://localhost:1234/v1`) and the loaded model's name
- **DeepSeek** (cloud) — your own API key and model (`deepseek-chat` by default)

Keys and URLs are only stored in the browser (localStorage) and are forwarded to the local backend proxy with each generation request — it never persists them to disk.

## Diagram syntax

A hand-rolled, extended subset of Mermaid flowchart syntax. Full reference — the "📖 Documentation" button under the code editor in the app itself. In short:

```
flowchart TD
  A[Rectangle] --> B(Rounded)
  B --> C{Diamond}
  C -Yes-> D([Stadium]) [green]
  C <-No-> E((Circle)) [red] [--]
```

- Shapes: `[..]` `(..)` `([..])` `((..))` `{..}`
- Arrows: `-->`, `<--`, `<-->`, `-Text->`, `<-Text->`, `<-Text-`
- Edge style/color: `[red]`, `[-]` / `[--]` / `[-.-]`
- Node color and position (standalone declaration line only): `A[Text] [red] [pin=120,340]`
- Color and style words are understood in both Russian and English: `[red]`/`[красный]`, `[dashed]`/`[прерывистая]`

## Project structure

```
apps/
  web/     — frontend (editor, canvas, AI panel)
  server/  — backend proxy for AI providers
```
