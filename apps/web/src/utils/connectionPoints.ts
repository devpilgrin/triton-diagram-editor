import type { NodeShape, PositionedNode } from "../types";

export type HandleSide = "top" | "right" | "bottom" | "left";

interface Point {
  x: number;
  y: number;
}

function centerOf(box: PositionedNode): Point {
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

/** Which side of `box` a line toward `otherCenter` would exit through first. */
function nearestSide(box: PositionedNode, otherCenter: Point): HandleSide {
  const center = centerOf(box);
  const dx = (otherCenter.x - center.x) / (box.width || 1);
  const dy = (otherCenter.y - center.y) / (box.height || 1);
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? "right" : "left";
  return dy > 0 ? "bottom" : "top";
}

const DIAMOND: NodeShape = "diamond";

/**
 * Picks a fixed handle (one of the 4 per node) for each end of an edge. This
 * is computed once per layout pass, from the layout's node positions — not
 * live on every render — so an edge stays pinned to the same point instead of
 * jumping to a different side as nodes move around it or get dragged.
 */
export function chooseHandles(
  source: PositionedNode,
  target: PositionedNode,
): { sourceHandle: HandleSide; targetHandle: HandleSide } {
  const sourceCenter = centerOf(source);
  const targetCenter = centerOf(target);

  const sourceHandle: HandleSide =
    source.shape === DIAMOND
      ? targetCenter.x < sourceCenter.x
        ? "left"
        : "right"
      : nearestSide(source, targetCenter);

  const targetHandle: HandleSide =
    target.shape === DIAMOND
      ? sourceCenter.y < targetCenter.y
        ? "top"
        : "bottom"
      : nearestSide(target, sourceCenter);

  return { sourceHandle, targetHandle };
}
