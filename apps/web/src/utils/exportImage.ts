import { getNodesBounds, getViewportForBounds, type ReactFlowInstance } from "@xyflow/react";
import { toPng, toSvg } from "html-to-image";

const PADDING = 40;

function prepareViewport(instance: ReactFlowInstance) {
  const nodes = instance.getNodes();
  const bounds = getNodesBounds(nodes);
  const width = Math.max(bounds.width + PADDING * 2, 200);
  const height = Math.max(bounds.height + PADDING * 2, 200);
  const viewport = getViewportForBounds(bounds, width, height, 0.5, 2, PADDING);

  const el = document.querySelector<HTMLElement>(".react-flow__viewport");
  if (!el) throw new Error("react-flow viewport element not found");

  return { el, width, height, viewport };
}

function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

export async function exportDiagramPng(
  instance: ReactFlowInstance,
  backgroundColor: string,
  filename = "triton-diagram.png",
) {
  const { el, width, height, viewport } = prepareViewport(instance);
  const dataUrl = await toPng(el, {
    backgroundColor,
    width,
    height,
    style: {
      width: `${width}px`,
      height: `${height}px`,
      transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
    },
  });
  downloadDataUrl(dataUrl, filename);
}

export async function exportDiagramSvg(
  instance: ReactFlowInstance,
  backgroundColor: string,
  filename = "triton-diagram.svg",
) {
  const { el, width, height, viewport } = prepareViewport(instance);
  const dataUrl = await toSvg(el, {
    backgroundColor,
    width,
    height,
    style: {
      width: `${width}px`,
      height: `${height}px`,
      transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
    },
  });
  downloadDataUrl(dataUrl, filename);
}
