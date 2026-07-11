# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This is an npm workspaces monorepo (`apps/web`, `apps/server`). Run all commands from the repo root unless noted.

- `npm run dev` — runs both the frontend (Vite, port 5173) and backend (tsx watch, port 8787) concurrently
- `npm run dev:web` / `npm run dev:server` — run just one side
- `npm run build` — builds server then web (`npm run build -w apps/server && npm run build -w apps/web`)
- `npm run lint -w apps/web` — oxlint (only linter configured; no lint script exists for apps/server)
- No test suite exists in this repo.

apps/web build is `tsc -b && vite build`; apps/server build is `tsc -p tsconfig.json`, run with `node dist/index.js` (`npm start -w apps/server`).

## Architecture

### Two apps, one diagram model

- **apps/web** — React + TypeScript + Vite frontend. The entire diagram editor.
- **apps/server** — Express backend. Its *only* job is proxying AI diagram-generation requests to LM Studio (local) or DeepSeek (cloud) so API keys/URLs never need CORS exposure from the browser. It is stateless: `baseUrl`/`apiKey`/`model` are sent per-request from the client (`POST /api/generate`), not read from server-side env. `apps/server/src/providers/openaiCompatible.ts` is the shared OpenAI-chat-completions caller; `lmstudio.ts`/`deepseek.ts` are thin wrappers; `prompt.ts` holds the system prompt that constrains the model's output to the exact syntax subset this app's parser understands.

### The Mermaid text is the source of truth — and it's a custom dialect

`useDiagramStore` (`apps/web/src/store/useDiagramStore.ts`) holds `text` (raw source) and `model` (parsed `DiagramModel`) as companion state. Every mutation — renaming a node, dragging a shape onto the palette, editing an edge's color — goes through a store action that updates `model` and then calls `serializeFlowchart` to regenerate `text`, or (from the code editor) the reverse via `parseFlowchart`. Canvas and code editor are two views of the same state, never edited independently.

`apps/web/src/mermaid/{parse,serialize,shapes}.ts` implement a **hand-rolled, intentionally-limited subset of Mermaid flowchart syntax with proprietary extensions** — not real Mermaid, and not meant to be. Do not assume compatibility with mermaid.js or "fix" the parser to match upstream Mermaid behavior. The extensions layered on top of the basic `flowchart` / node-shape / `-->` grammar:

- Arrow direction + inline label in one token: `A --> B`, `A <-- B`, `A <--> B`, `A -Label-> B`, `A <-Label-> B`, `A <-Label- B` (parsed by the single regex `ARROW_RE` in `parse.ts`). The legacy `-->|Label|` pipe form and `-.->`/`==>` tokens are still accepted for backward compatibility but are no longer emitted by the serializer.
- Trailing bracket annotations, parsed by content shape rather than a keyword: on edges, `[red]` / `[#hex]` sets color and `[-]` / `[--]` / `[-.-]` sets line style (solid/dashed/dashdot) — see `matchTrailingBrackets`. On **standalone node declaration lines only** (`A[Label] [red] [pin=120,340]`), the same bracket pattern sets node color and pinned canvas position (`matchNodeDeclBrackets`). Node brackets are deliberately *not* recognized when a node appears inline inside an edge chain, to avoid ambiguity with edge brackets — see the comment in `parse.ts`.
- Node shape is encoded by bracket delimiter, matching Mermaid: `[..]` rect, `(..)` round, `([..])` stadium, `((..))` circle, `{..}` diamond. The shape bracket must be immediately adjacent to the id (no space) — that's what disambiguates it from a trailing style/color bracket, which is always space-separated.

`apps/web/src/mermaid/examples.ts` and `DocsModal.tsx` are the two places example/reference material about this syntax lives; keep them in sync with `parse.ts`/`serialize.ts` if the grammar changes.

### Layout: ELK computes positions, but doesn't own edge routing

`apps/web/src/layout/elkLayout.ts` wraps `elkjs`. `algorithm: "hierarchical"` maps to ELK's `layered` algorithm, `"adaptive"` to `force`. A node with `model.pin` set keeps its exact `{x, y}` regardless of what ELK computes for it (ELK still lays out everything else around it).

Edge *geometry* is **not** read from ELK's edge routing output at all — that was tried and reverted (see git history / prior design) because ELK's bend points didn't stay in sync with live node dragging. Instead:

- `apps/web/src/utils/connectionPoints.ts` (`chooseHandles`) decides, **once per layout pass**, which of a node's four fixed connection points (top/right/bottom/left) each edge endpoint should attach to, based on the relative position of the two nodes at that moment. This gets stored as `sourceHandle`/`targetHandle` on the React Flow edge object.
- `Canvas.tsx`'s `onNodeDragStop` re-runs `chooseHandles` only for edges touching the just-dragged node, once, on drop — not during the drag and not on every render. This is intentional: recomputing per-render made edges flicker between attachment points; never recomputing left edges pinned to a stale side after a node moved far away. Don't "simplify" this back to a live/per-render calculation without re-reading why it changed.
- `DiagramEdge.tsx` renders the path with `getBezierPath` using whatever `sourceX/Y`/`sourcePosition` React Flow reports for that fixed handle — it does not compute connection geometry itself.
- Diamond nodes are a special case in both `chooseHandles` and `CustomNode.tsx`: top/bottom handles are target-only (entry), left/right are source-only (exit), matching classic flowchart decision-diamond convention, and are rendered as an actual `<svg><polygon>` (not CSS `clip-path`, which would also clip away the border) with `DIAMOND_INSET` kept in sync between the two files.

### React Flow selection is not the source of truth for selection

`selectedNodeId`/`selectedEdgeId` live in `useDiagramStore`, driven by React Flow's `onSelectionChange`. Because the layout effect in `Canvas.tsx` rebuilds the entire `nodes`/`edges` arrays from scratch on every relayout, it must explicitly re-apply `selected: true` to whichever node/edge matches the store's current selection (via `useDiagramStore.getState()`, not a subscribed value, to avoid re-triggering layout on every selection change) — otherwise React Flow's internal selection silently resets and the Toolbar's contextual panels (shape/color/pin controls) disappear.

### State

Two zustand stores: `useDiagramStore` (diagram content — see above) and `useAiStore` (AI provider/connection settings, persisted to `localStorage` via zustand's `persist`; generation state like `isGenerating`/`error` is not persisted).
