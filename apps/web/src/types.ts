export type NodeShape = "rect" | "round" | "stadium" | "circle" | "diamond";

export type Direction = "TB" | "BT" | "LR" | "RL";

export type LayoutAlgorithm = "hierarchical" | "adaptive";

export type EdgeLineStyle = "solid" | "dashed" | "dashdot";

// "forward": arrowhead at target only (default). "backward": arrowhead at
// source only. "both": arrowheads at both ends.
export type EdgeArrowDirection = "forward" | "backward" | "both";

export interface NodePin {
  x: number;
  y: number;
}

export interface DiagramNode {
  id: string;
  label: string;
  shape: NodeShape;
  color?: string;
  pin?: NodePin;
}

export interface DiagramEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  color?: string;
  lineStyle?: EdgeLineStyle;
  direction?: EdgeArrowDirection;
}

export interface DiagramModel {
  direction: Direction;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface PositionedNode extends DiagramNode {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ThemeTokens {
  id: string;
  name: string;
  mode: "light" | "dark";
  canvasBg: string;
  nodeBg: string;
  nodeBorder: string;
  nodeText: string;
  edgeStroke: string;
  edgeLabelBg: string;
  edgeLabelText: string;
  accent: string;
}
