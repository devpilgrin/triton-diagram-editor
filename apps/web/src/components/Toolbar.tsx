import { useState } from "react";
import { useReactFlow } from "@xyflow/react";
import type { Direction, LayoutAlgorithm, NodeShape, EdgeLineStyle, EdgeArrowDirection } from "../types";
import type { TranslationKey } from "../i18n/translations";
import { useT } from "../i18n/useT";
import { useLocaleStore } from "../store/useLocaleStore";
import { useDiagramStore } from "../store/useDiagramStore";
import { useAiStore } from "../store/useAiStore";
import { THEMES, getTheme } from "../themes/themes";
import { exportDiagramPng, exportDiagramSvg } from "../utils/exportImage";

const DIRECTIONS: { value: Direction; key: TranslationKey }[] = [
  { value: "TB", key: "dirTB" },
  { value: "BT", key: "dirBT" },
  { value: "LR", key: "dirLR" },
  { value: "RL", key: "dirRL" },
];

const ALGORITHMS: { value: LayoutAlgorithm; key: TranslationKey }[] = [
  { value: "hierarchical", key: "algoHierarchical" },
  { value: "adaptive", key: "algoAdaptive" },
];

const SHAPES: { value: NodeShape; key: TranslationKey }[] = [
  { value: "rect", key: "shapeRect" },
  { value: "round", key: "shapeRound" },
  { value: "stadium", key: "shapeStadium" },
  { value: "circle", key: "shapeCircle" },
  { value: "diamond", key: "shapeDiamond" },
];

const LINE_STYLES: { value: EdgeLineStyle; key: TranslationKey }[] = [
  { value: "solid", key: "lineSolid" },
  { value: "dashed", key: "lineDashed" },
  { value: "dashdot", key: "lineDashdot" },
];

const EDGE_DIRECTIONS: { value: EdgeArrowDirection; key: TranslationKey }[] = [
  { value: "forward", key: "edgeDirForward" },
  { value: "backward", key: "edgeDirBackward" },
  { value: "both", key: "edgeDirBoth" },
];

const THEME_LABEL_KEYS: Record<string, TranslationKey> = {
  ocean: "themeOcean",
  light: "themeLight",
  forest: "themeForest",
  sunset: "themeSunset",
  neutral: "themeNeutral",
};

export function Toolbar() {
  const t = useT();
  const language = useLocaleStore((s) => s.language);
  const setLanguage = useLocaleStore((s) => s.setLanguage);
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
      <div className="triton-brand" title={t("brand")}>
        🔱
      </div>

      <div className="triton-icon-control" title={t("directionTitle")}>
        <span>⬇️</span>
        <select value={model.direction} onChange={(e) => setDirection(e.target.value as Direction)}>
          {DIRECTIONS.map((d) => (
            <option key={d.value} value={d.value}>
              {t(d.key)}
            </option>
          ))}
        </select>
      </div>

      <div className="triton-icon-control" title={t("algorithmTitle")}>
        <span>🧩</span>
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value as LayoutAlgorithm)}>
          {ALGORITHMS.map((a) => (
            <option key={a.value} value={a.value}>
              {t(a.key)}
            </option>
          ))}
        </select>
      </div>

      <div className="triton-icon-control" title={t("themeTitle")}>
        <span>🎨</span>
        <select value={themeId} onChange={(e) => setThemeId(e.target.value)}>
          {THEMES.map((th) => (
            <option key={th.id} value={th.id}>
              {t(THEME_LABEL_KEYS[th.id])}
            </option>
          ))}
        </select>
      </div>

      <button className="triton-icon-button" onClick={reLayout} title={t("reLayoutTitle")}>
        🔄
      </button>

      <div className="triton-icon-control" title={t("newNodeShapeTitle")}>
        <span>▭</span>
        <select value={newNodeShape} onChange={(e) => setNewNodeShape(e.target.value as NodeShape)}>
          {SHAPES.map((s) => (
            <option key={s.value} value={s.value}>
              {t(s.key)}
            </option>
          ))}
        </select>
      </div>
      <button
        className="triton-icon-button"
        onClick={() => addNode(newNodeShape)}
        title={t("addNodeTitle")}
      >
        ➕
      </button>

      {selectedNode && (
        <>
          <div className="triton-toolbar-divider" />
          <div className="triton-icon-control triton-icon-control-highlight" title={t("selectedNodeShapeTitle")}>
            <span>🔷</span>
            <select
              value={selectedNode.shape}
              onChange={(e) => setNodeShape(selectedNode.id, e.target.value as NodeShape)}
            >
              {SHAPES.map((s) => (
                <option key={s.value} value={s.value}>
                  {t(s.key)}
                </option>
              ))}
            </select>
          </div>
          <input
            className="triton-color-input"
            type="text"
            value={selectedNode.color ?? ""}
            placeholder={theme.nodeBorder}
            title={t("nodeColorTitle")}
            onChange={(e) => setNodeColor(selectedNode.id, e.target.value || undefined)}
          />
          <button
            className={`triton-icon-button ${selectedNode.pin ? "triton-icon-button-active" : ""}`}
            title={selectedNode.pin ? t("unpinTitle") : t("pinTitle")}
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
            title={t("edgeColorTitle")}
            onChange={(e) => setEdgeColor(selectedEdge.id, e.target.value || undefined)}
          />
          <div className="triton-icon-control triton-icon-control-highlight" title={t("lineStyleTitle")}>
            <span>┈</span>
            <select
              value={selectedEdge.lineStyle ?? "solid"}
              onChange={(e) => setEdgeLineStyle(selectedEdge.id, e.target.value as EdgeLineStyle)}
            >
              {LINE_STYLES.map((s) => (
                <option key={s.value} value={s.value}>
                  {t(s.key)}
                </option>
              ))}
            </select>
          </div>
          <div className="triton-icon-control triton-icon-control-highlight" title={t("edgeDirectionTitle")}>
            <span>↔</span>
            <select
              value={selectedEdge.direction ?? "forward"}
              onChange={(e) => setEdgeDirection(selectedEdge.id, e.target.value as EdgeArrowDirection)}
            >
              {EDGE_DIRECTIONS.map((d) => (
                <option key={d.value} value={d.value}>
                  {t(d.key)}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="triton-toolbar-spacer" />

      <button className="triton-icon-button" onClick={handleCopy} title={t("copyCodeTitle")}>
        {copied ? "✅" : "📋"}
      </button>
      <button
        className="triton-icon-button"
        onClick={() => exportDiagramPng(reactFlow, theme.canvasBg)}
        title={t("exportPngTitle")}
      >
        🖼️
      </button>
      <button
        className="triton-icon-button"
        onClick={() => exportDiagramSvg(reactFlow, theme.canvasBg)}
        title={t("exportSvgTitle")}
      >
        🧾
      </button>
      <button
        className={`triton-icon-button ${aiPanelOpen ? "triton-icon-button-active" : ""}`}
        onClick={() => setAiPanelOpen(!aiPanelOpen)}
        title={t("aiAgentTitle")}
      >
        🤖
      </button>
      <button
        className="triton-icon-button"
        onClick={() => setLanguage(language === "ru" ? "en" : "ru")}
        title={t("languageTitle")}
      >
        {language === "ru" ? "RU" : "EN"}
      </button>
    </div>
  );
}
