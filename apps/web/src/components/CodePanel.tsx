import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { oneDark } from "@codemirror/theme-one-dark";
import { useDiagramStore } from "../store/useDiagramStore";
import { EXAMPLES } from "../mermaid/examples";
import { DocsModal } from "./DocsModal";

export function CodePanel() {
  const text = useDiagramStore((s) => s.text);
  const setText = useDiagramStore((s) => s.setText);
  const [docsOpen, setDocsOpen] = useState(false);

  return (
    <div className="triton-code-panel">
      <div className="triton-panel-title">Mermaid-код</div>
      <CodeMirror
        value={text}
        height="100%"
        theme={oneDark}
        basicSetup={{ lineNumbers: true, foldGutter: false }}
        onChange={(value) => setText(value)}
        className="triton-codemirror"
      />
      <div className="triton-examples-bar">
        {EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            className="triton-button triton-button-secondary triton-button-small"
            onClick={() => setText(ex.source)}
            title={`Загрузить пример: ${ex.name}`}
          >
            {ex.name}
          </button>
        ))}
        <button
          className="triton-icon-button"
          onClick={() => setDocsOpen(true)}
          title="Документация по синтаксису"
        >
          📖
        </button>
      </div>

      {docsOpen && <DocsModal onClose={() => setDocsOpen(false)} />}
    </div>
  );
}
