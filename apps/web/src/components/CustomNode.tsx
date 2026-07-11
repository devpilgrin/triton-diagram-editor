import { useState, useCallback } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { NodeShape } from "../types";
import { useDiagramStore } from "../store/useDiagramStore";
import { useT } from "../i18n/useT";

const SHAPE_STYLE: Record<Exclude<NodeShape, "diamond">, React.CSSProperties> = {
  rect: { borderRadius: 6 },
  round: { borderRadius: 20 },
  stadium: { borderRadius: 999 },
  circle: { borderRadius: "50%" },
};

// Matches DIAMOND_INSET in utils/connectionPoints.ts so the visible tip and the
// computed fixed connection point line up exactly.
const DIAMOND_POLYGON = "50,4 96,50 50,96 4,50";

// One connection point per side, all bidirectional (React Flow's
// isConnectableStart/isConnectableEnd both default to true), so any of the four
// can be dragged from or dropped onto — matching draw.io/Excalidraw-style
// multi-point connectors. The edge path snaps to one of these 4 fixed points
// rather than a continuously floating one (see utils/connectionPoints.ts).
const SIDES = [Position.Top, Position.Right, Position.Bottom, Position.Left];

// Diamonds (decisions) follow classic flowchart convention instead: a fixed
// entry at top/bottom, and exits fixed to left/right — not floating, not
// bidirectional per point.
const DIAMOND_HANDLES: { position: Position; type: "source" | "target"; id: string }[] = [
  { position: Position.Top, type: "target", id: "top" },
  { position: Position.Bottom, type: "target", id: "bottom" },
  { position: Position.Left, type: "source", id: "left" },
  { position: Position.Right, type: "source", id: "right" },
];

export interface TritonNodeData extends Record<string, unknown> {
  label: string;
  shape: NodeShape;
  color?: string;
  pinned?: boolean;
}

export function CustomNode({ id, data, selected }: NodeProps) {
  const t = useT();
  const { label, shape, color, pinned } = data as TritonNodeData;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(label);
  const renameNode = useDiagramStore((s) => s.renameNode);
  const isDiamond = shape === "diamond";

  const commit = useCallback(() => {
    setEditing(false);
    if (draft.trim() && draft !== label) renameNode(id, draft.trim());
  }, [draft, label, id, renameNode]);

  return (
    <div
      className={`triton-node ${isDiamond ? "triton-node-diamond" : ""} ${selected ? "triton-node-selected" : ""}`}
      style={isDiamond ? undefined : { ...SHAPE_STYLE[shape], borderColor: color }}
      onDoubleClick={() => {
        setDraft(label);
        setEditing(true);
      }}
    >
      {isDiamond && (
        <svg className="triton-diamond-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            points={DIAMOND_POLYGON}
            className="triton-diamond-shape"
            style={{ stroke: color }}
          />
        </svg>
      )}

      {pinned && (
        <span
          className="triton-node-pin"
          title={t("pinnedTitle")}
          style={{ background: color || "var(--triton-node-border)" }}
        />
      )}

      {isDiamond
        ? DIAMOND_HANDLES.map((h) => (
            <Handle
              key={h.id}
              type={h.type}
              position={h.position}
              id={h.id}
              className="triton-handle"
              isConnectableStart={h.type === "source"}
              isConnectableEnd={h.type === "target"}
            />
          ))
        : SIDES.map((side) => (
            <Handle key={side} type="source" position={side} id={side} className="triton-handle" />
          ))}

      {editing ? (
        <input
          className="triton-node-input"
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
        <span className="triton-node-label">{label}</span>
      )}
    </div>
  );
}
