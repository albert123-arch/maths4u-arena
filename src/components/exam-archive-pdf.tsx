"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import type { ArchivePdfExcerpt } from "@/lib/exam-archive-documents";
import styles from "./exam-archive.module.css";

type OpenPdf = { count: number; task?: PDFDocumentLoadingTask; document: Promise<PDFDocumentProxy> };
const openPdfs = new Map<string, OpenPdf>();

function openPdf(href: string) {
  const existing = openPdfs.get(href);
  if (existing) {
    existing.count++;
    return existing;
  }
  const open: OpenPdf = {
    count: 1,
    document: import("pdfjs-dist").then(pdf => {
      if (!open.count) throw new Error("PDF viewport unmounted");
      pdf.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
      open.task = pdf.getDocument({ url: href, withCredentials: true, disableRange: true, disableStream: true,
        enableXfa: false, cMapUrl: "/pdfjs/cmaps/", cMapPacked: true,
        standardFontDataUrl: "/pdfjs/standard_fonts/", wasmUrl: "/pdfjs/wasm/" });
      return open.task.promise;
    }),
  };
  openPdfs.set(href, open);
  return open;
}

type Clip = ArchivePdfExcerpt["clips"][number];
type SelectableText = { x: number; y: number; width: number; size: number; text: string };

function PdfClip({ href, clip, label, fallback }: { href: string; clip: Clip; label: string; fallback?: ReactNode }) {
  const frame = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [text, setText] = useState<SelectableText[]>([]);
  useEffect(() => {
    if (!frame.current) return;
    if (typeof IntersectionObserver === "undefined") {
      const handle = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(handle);
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        setVisible(true);
      }
    }, { rootMargin: "240px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  const { page, x, y, width, height } = clip;
  useEffect(() => {
    if (!visible) return;
    const open = openPdf(href);
    let closed = false;
    let render: { cancel(): void } | undefined;
    void open.document.then(async doc => {
      const sheet = await doc.getPage(page);
      const target = canvas.current;
      if (closed || !target) return;
      const base = sheet.getViewport({ scale: 1 });
      if (x + width > base.width + 1 || y + height > base.height + 1) throw new Error("PDF excerpt outside page");
      const scale = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
      target.width = Math.ceil(width * scale);
      target.height = Math.ceil(height * scale);
      const task = sheet.render({ canvas: target, viewport: base, transform: [scale, 0, 0, scale, -x * scale, -y * scale], annotationMode: 0 });
      render = task;
      await task.promise;
      const words = await sheet.getTextContent();
      if (closed) return;
      setText(words.items.flatMap(item => {
        if (!("str" in item) || !item.str.trim()) return [];
        const [left, baseline] = base.convertToViewportPoint(item.transform[4], item.transform[5]);
        if (left < x - 1 || baseline <= y || left >= x + width || baseline > y + height + 1) return [];
        const size = Math.max(1, item.height || Math.hypot(item.transform[2], item.transform[3]));
        return [{ x: left - x, y: baseline - y, width: Math.max(1, Math.min(item.width, x + width - left)), size, text: item.str }];
      }));
    }).catch(() => { if (!closed) setFailed(true); });
    return () => {
      closed = true;
      render?.cancel();
      if (--open.count === 0) {
        openPdfs.delete(href);
        void open.task?.destroy();
      }
    };
  }, [href, visible, page, x, y, width, height]);

  if (failed) return fallback ?? <p><a href={href} target="_blank" rel="noreferrer">Open the source PDF</a></p>;
  return <figure ref={frame} className={`${styles.asset} ${styles.pdfExcerpt}`} aria-label={label}>
    <div className={styles.pdfClip} style={{ width, aspectRatio: `${width} / ${height}` }}>
      <canvas ref={canvas} aria-hidden="true" />
      <svg viewBox={`0 0 ${width} ${height}`} className={styles.pdfTextLayer} aria-label={label}>
        {text.map((line, index) => <text key={index} x={line.x} y={line.y} fontSize={line.size}
          textLength={line.width} lengthAdjust="spacingAndGlyphs">{line.text}</text>)}
      </svg>
    </div>
  </figure>;
}

export function ExamArchivePdfExcerpt({ source, label, fallback }: { source: ArchivePdfExcerpt; label: string; fallback?: ReactNode }) {
  return <>{source.clips.map((clip, index) => <PdfClip key={`${clip.page}:${clip.x}:${clip.y}`} href={source.href}
    clip={clip} label={source.clips.length > 1 ? `${label} · ${index + 1}` : label} fallback={index === 0 ? fallback : null} />)}</>;
}
