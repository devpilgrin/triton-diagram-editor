import type { ThemeTokens } from "../types";

export const THEMES: ThemeTokens[] = [
  {
    id: "ocean",
    name: "Океан",
    mode: "dark",
    canvasBg: "#0b1220",
    nodeBg: "#132436",
    nodeBorder: "#2f7dd1",
    nodeText: "#e6f1ff",
    edgeStroke: "#4d9de0",
    edgeLabelBg: "#0b1220",
    edgeLabelText: "#9fc8ea",
    accent: "#2f7dd1",
  },
  {
    id: "light",
    name: "Светлая",
    mode: "light",
    canvasBg: "#f7f8fa",
    nodeBg: "#ffffff",
    nodeBorder: "#4a5568",
    nodeText: "#1a202c",
    edgeStroke: "#4a5568",
    edgeLabelBg: "#f7f8fa",
    edgeLabelText: "#2d3748",
    accent: "#3182ce",
  },
  {
    id: "forest",
    name: "Лес",
    mode: "dark",
    canvasBg: "#0f1a12",
    nodeBg: "#173323",
    nodeBorder: "#3fa66c",
    nodeText: "#e5f6ec",
    edgeStroke: "#5cbf82",
    edgeLabelBg: "#0f1a12",
    edgeLabelText: "#a9dcbd",
    accent: "#3fa66c",
  },
  {
    id: "sunset",
    name: "Закат",
    mode: "dark",
    canvasBg: "#1c1210",
    nodeBg: "#2e1c17",
    nodeBorder: "#e0793c",
    nodeText: "#fdece0",
    edgeStroke: "#e0793c",
    edgeLabelBg: "#1c1210",
    edgeLabelText: "#f0b489",
    accent: "#e0793c",
  },
  {
    id: "neutral",
    name: "Нейтральная",
    mode: "light",
    canvasBg: "#f1f1f1",
    nodeBg: "#e8e8e8",
    nodeBorder: "#6b6b6b",
    nodeText: "#232323",
    edgeStroke: "#6b6b6b",
    edgeLabelBg: "#f1f1f1",
    edgeLabelText: "#3d3d3d",
    accent: "#6b6b6b",
  },
];

export const DEFAULT_THEME_ID = "ocean";

export function getTheme(id: string): ThemeTokens {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
