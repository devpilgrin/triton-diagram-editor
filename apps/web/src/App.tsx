import { ReactFlowProvider } from "@xyflow/react";
import "./App.css";
import { Toolbar } from "./components/Toolbar";
import { CodePanel } from "./components/CodePanel";
import { Canvas } from "./components/Canvas";
import { AiPanel } from "./components/AiPanel";
import { useAiStore } from "./store/useAiStore";

function App() {
  const aiPanelOpen = useAiStore((s) => s.panelOpen);

  return (
    <ReactFlowProvider>
      <div className="triton-app">
        <Toolbar />
        <div className={`triton-workspace ${aiPanelOpen ? "triton-workspace-ai-open" : ""}`}>
          <CodePanel />
          <Canvas />
          <AiPanel />
        </div>
      </div>
    </ReactFlowProvider>
  );
}

export default App;
