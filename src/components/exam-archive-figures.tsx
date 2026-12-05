"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Button } from "./controls";
import styles from "./exam-archive.module.css";

type Diagram = { href: string; caption: string; width: number; height: number; fitWidth: number };

export function ArchiveFigures({ children, hasImages }: { children: ReactNode; hasImages: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const [size, setSize] = useState(100);
  const [zoom, setZoom] = useState(100);
  const [diagram, setDiagram] = useState<Diagram | null>(null);

  function openImage(image: HTMLImageElement) {
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
    if (!width || !height || !dialog.current) return;
    const fitWidth = Math.min(width, window.innerWidth * 0.9 - 48, (window.innerHeight * 0.7 - 16) * width / height);
    trigger.current = image;
    setDiagram({ href: image.currentSrc || image.src, caption: image.alt || "Diagram", width, height, fitWidth });
    setZoom(100);
    dialog.current.showModal();
  }

  function selectImage(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (target instanceof HTMLImageElement && target.getAttribute("role") === "button") {
      openImage(target);
      return;
    }
    const button = target instanceof Element ? target.closest("button[data-archive-open-image]") : null;
    const image = button?.closest("figure")?.querySelector("img");
    if (image) openImage(image);
  }

  function useKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target;
    if (target instanceof HTMLImageElement && target.getAttribute("role") === "button"
        && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openImage(target);
    }
  }

  if (!hasImages) return children;
  return <div className={styles.diagrams} style={{ "--archive-diagram-scale": size / 100 } as CSSProperties}>
    <div className={styles.diagramTools} role="group" aria-label="Diagram size">
      <span>Diagram size</span>
      <Button type="button" aria-label="Smaller diagrams" disabled={size <= 50} onClick={() => setSize(value => value - 25)}>−</Button>
      <Button type="button" aria-label="Reset diagram size" onClick={() => setSize(100)}>{size}%</Button>
      <Button type="button" aria-label="Larger diagrams" disabled={size >= 200} onClick={() => setSize(value => value + 25)}>+</Button>
    </div>
    <div className={styles.diagramContent} role="presentation" onClick={selectImage} onKeyDown={useKeyboard}>{children}</div>
    <dialog ref={dialog} className={styles.diagramDialog} aria-label="Diagram viewer" onClose={() => {
      setDiagram(null);
      trigger.current?.focus();
    }}>
      <div className={styles.diagramDialogHeader}>
        <h4>{diagram?.caption || "Diagram"}</h4>
        <div className={styles.diagramTools} role="group" aria-label="Diagram zoom">
          <Button type="button" aria-label="Zoom out" disabled={zoom <= 25} onClick={() => setZoom(value => value - 25)}>−</Button>
          <Button type="button" aria-label="Fit diagram" onClick={() => setZoom(100)}>{zoom}%</Button>
          <Button type="button" aria-label="Zoom in" disabled={zoom >= 300} onClick={() => setZoom(value => value + 25)}>+</Button>
          <Button type="button" onClick={() => dialog.current?.close()}>Close</Button>
        </div>
      </div>
      <div className={styles.diagramViewport}><div className={styles.diagramCanvas}>
        {diagram && <Image src={diagram.href} alt={diagram.caption} unoptimized width={diagram.width} height={diagram.height}
          style={{ width: diagram.fitWidth * zoom / 100, height: "auto" }} referrerPolicy="no-referrer" />}
      </div></div>
    </dialog>
  </div>;
}
