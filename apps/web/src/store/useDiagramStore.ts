import { create } from "zustand";
import type { Direction, LayoutAlgorithm, NodeShape, EdgeLineStyle, EdgeArrowDirection } from "../types";
import { parseFlowchart } from "../mermaid/parse";
import { serializeFlowchart } from "../mermaid/serialize";
import { DEFAULT_THEME_ID } from "../themes/themes";

export const SAMPLE_SOURCE = `flowchart TD
  A[Начало] --> B{Есть данные?}
  B -->|Да| C[Обработать]
  B -->|Нет| D[Запросить данные]
  D --> B
  C --> E[Сохранить результат]
  E --> F[Конец]`;

function nextNodeId(existing: Set<string>): string {
  let i = existing.size + 1;
  let id = `n${i}`;
  while (existing.has(id)) {
    i += 1;
    id = `n${i}`;
  }
  return id;
}

interface DiagramState {
  text: string;
  model: ReturnType<typeof parseFlowchart>;
  algorithm: LayoutAlgorithm;
  themeId: string;
  layoutVersion: number;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  setText: (text: string) => void;
  setDirection: (direction: Direction) => void;
  setAlgorithm: (algorithm: LayoutAlgorithm) => void;
  setThemeId: (themeId: string) => void;
  renameNode: (id: string, label: string) => void;
  renameEdgeLabel: (id: string, label: string) => void;
  setEdgeColor: (id: string, color: string | undefined) => void;
  setEdgeLineStyle: (id: string, lineStyle: EdgeLineStyle) => void;
  setEdgeDirection: (id: string, direction: EdgeArrowDirection) => void;
  setNodeShape: (id: string, shape: NodeShape) => void;
  setNodeColor: (id: string, color: string | undefined) => void;
  pinNode: (id: string, x: number, y: number) => void;
  unpinNode: (id: string) => void;
  addNode: (shape?: NodeShape) => void;
  addEdge: (source: string, target: string) => void;
  removeNode: (id: string) => void;
  removeEdge: (id: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setSelectedEdgeId: (id: string | null) => void;
  reLayout: () => void;
}

export const useDiagramStore = create<DiagramState>((set, get) => ({
  text: SAMPLE_SOURCE,
  model: parseFlowchart(SAMPLE_SOURCE),
  algorithm: "hierarchical",
  themeId: DEFAULT_THEME_ID,
  layoutVersion: 0,
  selectedNodeId: null,
  selectedEdgeId: null,

  setText: (text) => {
    const model = parseFlowchart(text);
    set({ text, model, layoutVersion: get().layoutVersion + 1 });
  },

  setDirection: (direction) => {
    const model = { ...get().model, direction };
    const text = serializeFlowchart(model);
    set({ model, text, layoutVersion: get().layoutVersion + 1 });
  },

  setAlgorithm: (algorithm) => {
    set({ algorithm, layoutVersion: get().layoutVersion + 1 });
  },

  setThemeId: (themeId) => set({ themeId }),

  renameNode: (id, label) => {
    const model = {
      ...get().model,
      nodes: get().model.nodes.map((n) => (n.id === id ? { ...n, label } : n)),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  renameEdgeLabel: (id, label) => {
    const model = {
      ...get().model,
      edges: get().model.edges.map((e) =>
        e.id === id ? { ...e, label: label.trim() || undefined } : e,
      ),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  setEdgeColor: (id, color) => {
    const model = {
      ...get().model,
      edges: get().model.edges.map((e) => (e.id === id ? { ...e, color } : e)),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  setEdgeLineStyle: (id, lineStyle) => {
    const model = {
      ...get().model,
      edges: get().model.edges.map((e) =>
        e.id === id ? { ...e, lineStyle: lineStyle === "solid" ? undefined : lineStyle } : e,
      ),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  setEdgeDirection: (id, direction) => {
    const model = {
      ...get().model,
      edges: get().model.edges.map((e) =>
        e.id === id ? { ...e, direction: direction === "forward" ? undefined : direction } : e,
      ),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  setNodeShape: (id, shape) => {
    const model = {
      ...get().model,
      nodes: get().model.nodes.map((n) => (n.id === id ? { ...n, shape } : n)),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  setNodeColor: (id, color) => {
    const model = {
      ...get().model,
      nodes: get().model.nodes.map((n) => (n.id === id ? { ...n, color } : n)),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  pinNode: (id, x, y) => {
    const model = {
      ...get().model,
      nodes: get().model.nodes.map((n) => (n.id === id ? { ...n, pin: { x, y } } : n)),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  unpinNode: (id) => {
    const model = {
      ...get().model,
      nodes: get().model.nodes.map((n) => (n.id === id ? { ...n, pin: undefined } : n)),
    };
    const text = serializeFlowchart(model);
    set({ model, text });
  },

  addNode: (shape = "rect") => {
    const model = get().model;
    const ids = new Set(model.nodes.map((n) => n.id));
    const id = nextNodeId(ids);
    const newModel = {
      ...model,
      nodes: [...model.nodes, { id, label: "Новый узел", shape }],
    };
    const text = serializeFlowchart(newModel);
    set({ model: newModel, text, layoutVersion: get().layoutVersion + 1 });
  },

  addEdge: (source, target) => {
    const model = get().model;
    if (source === target) return;
    if (model.edges.some((e) => e.source === source && e.target === target)) return;
    const id = `e${model.edges.length}-${source}-${target}`;
    const newModel = { ...model, edges: [...model.edges, { id, source, target }] };
    const text = serializeFlowchart(newModel);
    set({ model: newModel, text });
  },

  removeNode: (id) => {
    const model = get().model;
    const newModel = {
      ...model,
      nodes: model.nodes.filter((n) => n.id !== id),
      edges: model.edges.filter((e) => e.source !== id && e.target !== id),
    };
    const text = serializeFlowchart(newModel);
    set({
      model: newModel,
      text,
      layoutVersion: get().layoutVersion + 1,
      selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId,
    });
  },

  removeEdge: (id) => {
    const model = get().model;
    const newModel = { ...model, edges: model.edges.filter((e) => e.id !== id) };
    const text = serializeFlowchart(newModel);
    set({
      model: newModel,
      text,
      selectedEdgeId: get().selectedEdgeId === id ? null : get().selectedEdgeId,
    });
  },

  setSelectedNodeId: (selectedNodeId) => set({ selectedNodeId }),
  setSelectedEdgeId: (selectedEdgeId) => set({ selectedEdgeId }),

  reLayout: () => set({ layoutVersion: get().layoutVersion + 1 }),
}));
