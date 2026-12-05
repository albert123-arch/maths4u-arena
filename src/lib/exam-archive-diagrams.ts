import { z } from "zod";
import { verifyBankSvg } from "./bank-svg.mjs";

export const archiveDiagramId = /^typed-diagram-[a-z0-9-]{1,64}$/;
export const archiveDiagramSchema = z.object({
  id: z.string().regex(archiveDiagramId), caption: z.string().trim().min(1).max(500),
  svg: z.string().min(1).max(1024 * 1024).refine(value => {
    try { verifyBankSvg(Buffer.from(value)); return true; } catch { return false; }
  }, "Archive diagrams must be passive, self-contained SVG."),
}).strict();

export function archiveDiagrams(value: unknown) {
  return new Map(Array.isArray(value) ? value.flatMap(item => {
    const parsed = archiveDiagramSchema.safeParse(item && typeof item === "object" && !Array.isArray(item)
      ? { id: item.id, caption: item.caption, svg: item.svg } : item);
    return parsed.success ? [[parsed.data.id, parsed.data] as const] : [];
  }) : []);
}

/** Only a complete marker paragraph may reference an authenticated archive asset. */
export function archiveDiagramReferences(value: string) {
  const pattern = /<p>\[\[diagram:(typed-diagram-[a-z0-9-]{1,64})\]\]<\/p>/g;
  const ids = [...value.matchAll(pattern)].map(match => match[1]);
  return /\[\[diagram:/.test(value.replace(pattern, "")) ? null : ids;
}

export function checkArchiveDiagramReferences(html: (string | null | undefined)[], sourceImages: unknown, reviewedImages: unknown) {
  const source = archiveDiagrams(sourceImages), reviewed = archiveDiagrams(reviewedImages);
  for (const [id, value] of reviewed) {
    const original = source.get(id);
    if (original && (original.svg !== value.svg || original.caption !== value.caption)) throw new Error("SUPPORT_DIAGRAM_COLLISION");
    source.set(id, value);
  }
  for (const value of html) {
    const ids = archiveDiagramReferences(value ?? "");
    if (!ids || ids.some(id => !source.has(id))) throw new Error("SUPPORT_DIAGRAM_MISSING");
  }
}
