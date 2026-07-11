import { useState, useCallback } from "react";
import { BaseEdge, EdgeLabelRenderer, getBezierPath, type EdgeProps } from "@xyflow/react";
import { useDiagramStore } from "../store/useDiagramStore";

export function DiagramEdge({
  id,
  sourceX,
  sourceY,
  sourcePosition,
  targetX,
  targetY,
  targetPosition,
  style,
  markerEnd,
  markerStart,
  label,
  labelStyle,
  labelBgStyle,
}: EdgeProps) {
  const renameEdgeLabel = useDiagramStore((s) => s.renameEdgeLabel);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(typeof label === "string" ? label : "");

  // sourceX/Y and targetX/Y are React Flow's live position for whichever
  // handle this edge was pinned to in Canvas.tsx (see chooseHandles /
  // connectionPoints.ts) — chosen once at layout time, so the edge always
  // touches the same fixed point and never jumps to a different side, while
  // still following the node live as it's dragged.
  const [path, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const commit = useCallback(() => {
    setEditing(false);
    renameEdgeLabel(id, draft);
  }, [draft, id, renameEdgeLabel]);

  return (
    <>
      <BaseEdge path={path} style={style} markerEnd={markerEnd} markerStart={markerStart} />
      <EdgeLabelRenderer>
        {editing ? (
          <input
            className="nodrag nopan triton-edge-label-input"
            style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
              if (e.key === "Escape") setEditing(false);
            }}
          />
        ) : (
          <div
            className={`nodrag nopan triton-edge-label ${label ? "" : "triton-edge-label-empty"}`}
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
              background: (label ? labelBgStyle?.fill : undefined) as string | undefined,
              color: labelStyle?.fill as string | undefined,
              fontSize: (labelStyle?.fontSize as number | undefined) ?? 12,
            }}
            onDoubleClick={() => {
              setDraft(typeof label === "string" ? label : "");
              setEditing(true);
            }}
          >
            {label || "+"}
          </div>
        )}
      </EdgeLabelRenderer>
    </>
  );
}
