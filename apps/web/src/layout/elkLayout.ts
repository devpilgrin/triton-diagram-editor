import ELK, { type ElkNode } from "elkjs/lib/elk.bundled.js";
import type { Direction, DiagramModel, LayoutAlgorithm, PositionedNode } from "../types";

const elk = new ELK();

const NODE_WIDTH = 160;
const NODE_HEIGHT = 56;

const ELK_DIRECTION: Record<Direction, string> = {
  TB: "DOWN",
  BT: "UP",
  LR: "RIGHT",
  RL: "LEFT",
};

export interface LayoutResult {
  nodes: PositionedNode[];
  width: number;
  height: number;
}

export async function layoutDiagram(
  model: DiagramModel,
  algorithm: LayoutAlgorithm,
): Promise<LayoutResult> {
  const elkAlgorithm = algorithm === "hierarchical" ? "layered" : "force";

  const graph: ElkNode = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": elkAlgorithm,
      "elk.direction": ELK_DIRECTION[model.direction],
      "elk.spacing.nodeNode": "48",
      "elk.layered.spacing.nodeNodeBetweenLayers": "72",
      "elk.spacing.edgeNode": "32",
      "elk.spacing.edgeEdge": "16",
      ...(elkAlgorithm === "layered"
        ? {
            // Guides node ordering/placement to minimize crossings; the edge
            // geometry itself is recomputed live in DiagramEdge, not read from here.
            "elk.edgeRouting": "ORTHOGONAL",
            "elk.layered.nodePlacement.strategy": "NETWORK_SIMPLEX",
          }
        : { "elk.force.iterations": "300", "elk.force.repulsivePower": "1" }),
    },
    children: model.nodes.map((n) => ({
      id: n.id,
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
    })),
    edges: model.edges.map((e) => ({
      id: e.id,
      sources: [e.source],
      targets: [e.target],
    })),
  };

  const result = await elk.layout(graph);

  // Pinned nodes keep the exact position the user fixed them at — ELK still
  // computes a spot for them (so it accounts for their edges), but that result
  // is overridden here rather than fed back into the graph.
  const positioned: PositionedNode[] = model.nodes.map((n) => {
    const child = result.children?.find((c) => c.id === n.id);
    return {
      ...n,
      x: n.pin?.x ?? child?.x ?? 0,
      y: n.pin?.y ?? child?.y ?? 0,
      width: child?.width ?? NODE_WIDTH,
      height: child?.height ?? NODE_HEIGHT,
    };
  });

  return {
    nodes: positioned,
    width: result.width ?? 0,
    height: result.height ?? 0,
  };
}
