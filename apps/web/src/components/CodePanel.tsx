import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { oneDark } from "@codemirror/theme-one-dark";
import { useDiagramStore } from "../store/useDiagramStore";
import { useLocaleStore } from "../store/useLocaleStore";
import { useT } from "../i18n/useT";
import { EXAMPLES } from "../mermaid/examples";
import { DocsModal } from "./DocsModal";

export function CodePanel() {
  const t = useT();
  const language = useLocaleStore((s) => s.language);
  const text = useDiagramStore((s) => s.text);
  const setText = useDiagramStore((s) => s.setText);
  const [docsOpen, setDocsOpen] = useState(false);

  return (
    <div className="triton-code-panel">
      <div className="triton-panel-title">{t("codeTitle")}</div>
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
            onClick={() => setText(ex.source[language])}
            title={`${t("loadExamplePrefix")}${t(ex.nameKey)}`}
          >
            {t(ex.nameKey)}
          </button>
        ))}
        <button
          className="triton-icon-button"
          onClick={() => setDocsOpen(true)}
          title={t("docsTitle")}
        >
          📖
        </button>
      </div>

      {docsOpen && <DocsModal onClose={() => setDocsOpen(false)} />}
    </div>
  );
}
