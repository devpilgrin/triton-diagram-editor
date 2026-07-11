import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useT } from "../i18n/useT";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  width?: number;
}

export function Modal({ title, onClose, children, width = 420 }: ModalProps) {
  const t = useT();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div className="triton-modal-backdrop" onMouseDown={onClose}>
      <div
        className="triton-modal"
        style={{ width }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="triton-modal-header">
          <span>{title}</span>
          <button className="triton-ai-close" onClick={onClose} title={t("closeTitle")}>
            ✕
          </button>
        </div>
        <div className="triton-modal-body">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
