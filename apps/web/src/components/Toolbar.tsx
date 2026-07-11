import { useState } from "react";
import { useReactFlow } from "@xyflow/react";
import type { Direction, LayoutAlgorithm, NodeShape, EdgeLineStyle, EdgeArrowDirection } from "../types";
import { useDiagramStore } from "../store/useDiagramStore";
import { useAiStore } from "../store/useAiStore";
import { THEMES, getTheme } from "../themes/themes";
import { exportDiagramPng, exportDiagramSvg } from "../utils/exportImage";

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: "TB", label: "Сверху вниз" },
  { value: "BT", label: "Снизу вверх" },
  { value: "LR", label: "Слева направо" },
  { value: "RL", label: "Справа налево" },
];

const ALGORITHMS: { value: LayoutAlgorithm; label: string }[] = [
  { value: "hierarchical", label: "Иерархический" },
  { value: "adaptive", label: "Адаптивный" },
];

const SHAPES: { value: NodeShape; label: string }[] = [
  { value: "rect", label: "Прямоугольник" },
  { value: "round", label: "Скруглённый" },
  { value: "stadium", label: "Таблетка" },
  { value: "circle", label: "Круг" },
  { value: "diamond", label: "Ромб" },
];

const LINE_STYLES: { value: EdgeLineStyle; label: string }[] = [
  { value: "solid", label: "Сплошная" },
  { value: "dashed", label: "Прерывистая" },
  { value: "dashdot", label: "Прерывистая с точками" },
];

const EDGE_DIRECTIONS: { value: EdgeArrowDirection; label: string }[] = [
  { value: "forward", label: "Обычная →" },
  { value: "backward", label: "Обратная ←" },
  { value: "both", label: "Двунаправленная ↔" },
];

export function Toolbar() {
  const model = useDiagramStore((s) => s.model);
  const text = useDiagramStore((s) => s.text);
  const algorithm = useDiagramStore((s) => s.algorithm);
  const themeId = useDiagramStore((s) => s.themeId);
  const setDirection = useDiagramStore((s) => s.setDirection);
  const setAlgorithm = useDiagramStore((s) => s.setAlgorithm);
  const setThemeId = useDiagramStore((s) => s.setThemeId);
  const reLayout = useDiagramStore((s) => s.reLayout);
  const addNode = useDiagramStore((s) => s.addNode);
  const setNodeShape = useDiagramStore((s) => s.setNodeShape);
  const setNodeColor = useDiagramStore((s) => s.setNodeColor);
  const pinNode = useDiagramStore((s) => s.pinNode);
  const unpinNode = useDiagramStore((s) => s.unpinNode);
  const selectedNodeId = useDiagramStore((s) => s.selectedNodeId);
  const selectedEdgeId = useDiagramStore((s) => s.selectedEdgeId);
  const setEdgeColor = useDiagramStore((s) => s.setEdgeColor);
  const setEdgeLineStyle = useDiagramStore((s) => s.setEdgeLineStyle);
  const setEdgeDirection = useDiagramStore((s) => s.setEdgeDirection);
  const reactFlow = useReactFlow();
  const [copied, setCopied] = useState(false);
  const [newNodeShape, setNewNodeShape] = useState<NodeShape>("rect");
  const aiPanelOpen = useAiStore((s) => s.panelOpen);
  const setAiPanelOpen = useAiStore((s) => s.setPanelOpen);

  const theme = getTheme(themeId);
  const selectedNode = model.nodes.find((n) => n.id === selectedNodeId) ?? null;
  const selectedEdge = model.edges.find((e) => e.id === selectedEdgeId) ?? null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="triton-toolbar">
      <div className="triton-brand" title="Тритон">
        🔱
      </div>

      <div className="triton-icon-control" title="Направление лайаута">
        <span>⬇️</span>
        <select value={model.direction} onChange={(e) => setDirection(e.target.value as Direction)}>
          {DIRECTIONS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      <div className="triton-icon-control" title="Алгоритм автолайаута">
        <span>🧩</span>
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value as LayoutAlgorithm)}>
          {ALGORITHMS.map((a) => (
            <option key={a.value} value={a.value}>
              {a.label}
            </option>
          ))}
        </select>
      </div>

      <div className="triton-icon-control" title="Тема оформления">
        <span>🎨</span>
        <select value={themeId} onChange={(e) => setThemeId(e.target.value)}>
          {THEMES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <button className="triton-icon-button" onClick={reLayout} title="Пересчитать лайаут">
        🔄
      </button>

      <div className="triton-icon-control" title="Форма нового узла">
        <span>▭</span>
        <select value={newNodeShape} onChange={(e) => setNewNodeShape(e.target.value as NodeShape)}>
          {SHAPES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <button
        className="triton-icon-button"
        onClick={() => addNode(newNodeShape)}
        title="Добавить узел"
      >
        ➕
      </button>

      {selectedNode && (
        <>
          <div className="triton-toolbar-divider" />
          <div className="triton-icon-control triton-icon-control-highlight" title="Форма выбранного узла">
            <span>🔷</span>
            <select
              value={selectedNode.shape}
              onChange={(e) => setNodeShape(selectedNode.id, e.target.value as NodeShape)}
            >
              {SHAPES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <input
            className="triton-color-input"
            type="text"
            value={selectedNode.color ?? ""}
            placeholder={theme.nodeBorder}
            title="Цвет узла"
            onChange={(e) => setNodeColor(selectedNode.id, e.target.value || undefined)}
          />
          <button
            className={`triton-icon-button ${selectedNode.pin ? "triton-icon-button-active" : ""}`}
            title={selectedNode.pin ? "Открепить позицию" : "Закрепить позицию"}
            onClick={() => {
              if (selectedNode.pin) {
                unpinNode(selectedNode.id);
              } else {
                const live = reactFlow.getNode(selectedNode.id);
                if (live) pinNode(selectedNode.id, live.position.x, live.position.y);
              }
            }}
          >
            📌
          </button>
        </>
      )}

      {selectedEdge && (
        <>
          <div className="triton-toolbar-divider" />
          <input
            className="triton-color-input"
            type="text"
            value={selectedEdge.color ?? ""}
            placeholder={theme.edgeStroke}
            title="Цвет стрелки"
            onChange={(e) => setEdgeColor(selectedEdge.id, e.target.value || undefined)}
          />
          <div className="triton-icon-control triton-icon-control-highlight" title="Стиль линии">
            <span>┈</span>
            <select
              value={selectedEdge.lineStyle ?? "solid"}
              onChange={(e) => setEdgeLineStyle(selectedEdge.id, e.target.value as EdgeLineStyle)}
            >
              {LINE_STYLES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="triton-icon-control triton-icon-control-highlight" title="Направление стрелки">
            <span>↔</span>
            <select
              value={selectedEdge.direction ?? "forward"}
              onChange={(e) => setEdgeDirection(selectedEdge.id, e.target.value as EdgeArrowDirection)}
            >
              {EDGE_DIRECTIONS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="triton-toolbar-spacer" />

      <button className="triton-icon-button" onClick={handleCopy} title="Копировать код">
        {copied ? "✅" : "📋"}
      </button>
      <button
        className="triton-icon-button"
        onClick={() => exportDiagramPng(reactFlow, theme.canvasBg)}
        title="Экспорт PNG"
      >
        🖼️
      </button>
      <button
        className="triton-icon-button"
        onClick={() => exportDiagramSvg(reactFlow, theme.canvasBg)}
        title="Экспорт SVG"
      >
        🧾
      </button>
      <button
        className={`triton-icon-button ${aiPanelOpen ? "triton-icon-button-active" : ""}`}
        onClick={() => setAiPanelOpen(!aiPanelOpen)}
        title="AI-агент"
      >
        🤖
      </button>
    </div>
  );
}
