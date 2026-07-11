import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  ConnectionMode,
  useReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type NodeTypes,
  type NodeChange,
  type EdgeChange,
  type Connection,
  type OnSelectionChangeParams,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useDiagramStore } from "../store/useDiagramStore";
import { layoutDiagram } from "../layout/elkLayout";
import { CustomNode, type TritonNodeData } from "./CustomNode";
import { DiagramEdge } from "./DiagramEdge";
import { chooseHandles } from "../utils/connectionPoints";
import { getTheme } from "../themes/themes";
import type { PositionedNode, EdgeLineStyle } from "../types";

const DASH_ARRAYS: Record<EdgeLineStyle, string | undefined> = {
  solid: undefined,
  dashed: "8 5",
  dashdot: "8 4 2 4",
};

function nodeBox(n: Node<TritonNodeData>): PositionedNode {
  return {
    id: n.id,
    label: n.data.label,
    shape: n.data.shape,
    x: n.position.x,
    y: n.position.y,
    width: (n.style?.width as number) ?? 160,
    height: (n.style?.height as number) ?? 56,
  };
}

const nodeTypes: NodeTypes = { triton: CustomNode };
const edgeTypes = { diagram: DiagramEdge };

export function Canvas() {
  const model = useDiagramStore((s) => s.model);
  const algorithm = useDiagramStore((s) => s.algorithm);
  const themeId = useDiagramStore((s) => s.themeId);
  const layoutVersion = useDiagramStore((s) => s.layoutVersion);
  const theme = getTheme(themeId);
  const { fitView } = useReactFlow();
  const removeNodeStore = useDiagramStore((s) => s.removeNode);
  const removeEdgeStore = useDiagramStore((s) => s.removeEdge);
  const addEdgeStore = useDiagramStore((s) => s.addEdge);
  const setSelectedNodeId = useDiagramStore((s) => s.setSelectedNodeId);
  const setSelectedEdgeId = useDiagramStore((s) => s.setSelectedEdgeId);
  const pinNode = useDiagramStore((s) => s.pinNode);

  const [nodes, setNodes] = useState<Node<TritonNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  const onNodesChange = useCallback(
    (changes: NodeChange<Node<TritonNodeData>>[]) => {
      setNodes((nds) => applyNodeChanges(changes, nds));
      for (const change of changes) {
        if (change.type === "remove") removeNodeStore(change.id);
      }
    },
    [removeNodeStore],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges((eds) => applyEdgeChanges(changes, eds));
      for (const change of changes) {
        if (change.type === "remove") removeEdgeStore(change.id);
      }
    },
    [removeEdgeStore],
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;
      addEdgeStore(connection.source, connection.target);
    },
    [addEdgeStore],
  );

  const onSelectionChange = useCallback(
    ({ nodes: selectedNodes, edges: selectedEdges }: OnSelectionChangeParams) => {
      setSelectedNodeId(selectedNodes.length === 1 ? selectedNodes[0].id : null);
      setSelectedEdgeId(selectedEdges.length === 1 ? selectedEdges[0].id : null);
    },
    [setSelectedNodeId, setSelectedEdgeId],
  );

  // A dragged node keeps its edges' connection points fixed *during* the drag
  // (no live recompute, so nothing jumps around while dragging). Once the
  // node is dropped, edges touching it get one fresh pick — so a node moved
  // far from its original spot doesn't stay pinned to a now-nonsensical side.
  const onNodeDragStop = useCallback(
    (_: unknown, draggedNode: Node<TritonNodeData>) => {
      const boxes = new Map(nodes.map((n) => [n.id, nodeBox(n)]));
      boxes.set(draggedNode.id, nodeBox(draggedNode));
      setEdges((eds) =>
        eds.map((edge) => {
          if (edge.source !== draggedNode.id && edge.target !== draggedNode.id) return edge;
          const sourceBox = boxes.get(edge.source);
          const targetBox = boxes.get(edge.target);
          if (!sourceBox || !targetBox) return edge;
          const handles = chooseHandles(sourceBox, targetBox);
          return { ...edge, sourceHandle: handles.sourceHandle, targetHandle: handles.targetHandle };
        }),
      );
      // Already-pinned nodes stay pinned wherever they're dragged to next.
      const modelNode = model.nodes.find((n) => n.id === draggedNode.id);
      if (modelNode?.pin) {
        pinNode(draggedNode.id, draggedNode.position.x, draggedNode.position.y);
      }
    },
    [nodes, model.nodes, pinNode],
  );

  useEffect(() => {
    let cancelled = false;
    layoutDiagram(model, algorithm).then((result) => {
      if (cancelled) return;
      // Rebuilding these arrays wholesale drops React Flow's own `selected`
      // flag (it isn't tracked in our store's model), which would otherwise
      // silently clear the current selection — and the Toolbar's node/edge
      // panels with it. Read the current selection without subscribing to it,
      // so selecting something doesn't itself trigger a relayout.
      const { selectedNodeId, selectedEdgeId } = useDiagramStore.getState();
      setNodes(
        result.nodes.map((n) => ({
          id: n.id,
          type: "triton",
          position: { x: n.x, y: n.y },
          data: { label: n.label, shape: n.shape, color: n.color, pinned: !!n.pin },
          style: { width: n.width, height: n.height },
          selected: n.id === selectedNodeId,
        })),
      );
      const nodeById = new Map(result.nodes.map((n) => [n.id, n]));
      setEdges(
        model.edges.map((e) => {
          const sourceBox = nodeById.get(e.source);
          const targetBox = nodeById.get(e.target);
          const handles =
            sourceBox && targetBox ? chooseHandles(sourceBox, targetBox) : undefined;
          const stroke = e.color || theme.edgeStroke;
          const hasStartArrow = e.direction === "backward" || e.direction === "both";
          const hasEndArrow = e.direction !== "backward";
          return {
            id: e.id,
            source: e.source,
            target: e.target,
            sourceHandle: handles?.sourceHandle,
            targetHandle: handles?.targetHandle,
            label: e.label,
            type: "diagram",
            animated: false,
            selected: e.id === selectedEdgeId,
            style: { stroke, strokeWidth: 1.5, strokeDasharray: DASH_ARRAYS[e.lineStyle ?? "solid"] },
            labelBgStyle: { fill: theme.edgeLabelBg },
            labelStyle: { fill: theme.edgeLabelText, fontSize: 12 },
            markerEnd: hasEndArrow ? { type: "arrowclosed" as const, color: stroke } : undefined,
            markerStart: hasStartArrow ? { type: "arrowclosed" as const, color: stroke } : undefined,
          };
        }),
      );
      requestAnimationFrame(() => fitView({ duration: 300, padding: 0.15 }));
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model, algorithm, layoutVersion, theme.edgeStroke, theme.edgeLabelBg, theme.edgeLabelText]);

  const cssVars = useMemo(
    () =>
      ({
        "--triton-canvas-bg": theme.canvasBg,
        "--triton-node-bg": theme.nodeBg,
        "--triton-node-border": theme.nodeBorder,
        "--triton-node-text": theme.nodeText,
        "--triton-accent": theme.accent,
      }) as React.CSSProperties,
    [theme],
  );

  return (
    <div className="triton-canvas" style={cssVars}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onSelectionChange={onSelectionChange}
        onNodeDragStop={onNodeDragStop}
        connectionMode={ConnectionMode.Loose}
        deleteKeyCode={["Backspace", "Delete"]}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        colorMode={theme.mode}
        style={{ backgroundColor: theme.canvasBg }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color={theme.nodeBorder} gap={24} bgColor={theme.canvasBg} />
        <Controls />
        <MiniMap
          nodeColor={theme.nodeBg}
          maskColor="rgba(0,0,0,0.4)"
          style={{ background: theme.canvasBg }}
        />
      </ReactFlow>
    </div>
  );
}
