import type { StudyLesson } from "./study-lesson-model";

const escapePattern = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Add a definition trigger to the first plain-text occurrence of each term. */
export function inlineLessonGlossary(study: StudyLesson, popupId: string) {
  const terms = new Map(study.glossary.map((word, index) => [word.term.toLowerCase(), index]));
  const alternatives = [...terms.keys()].filter(Boolean).sort((a, b) => b.length - a.length).map(escapePattern);
  if (!alternatives.length) return study.sections;
  const matches = new RegExp("&[\\w#]+;|(?<![\\p{L}\\p{N}_])(?:" + alternatives.join("|") + ")(?![\\p{L}\\p{N}_])", "giu");
  const linked = new Set<number>();
  function annotate(html: string) {
    // Restrict substitutions to plain paragraphs. Existing links, math markup,
    // figures, attributes and other authored HTML retain their original structure.
    return html.replace(/<p>([^<]*)<\/p>/g, (paragraph: string, prose: string) => {
      const updated = prose.replace(matches, term => {
        const index = terms.get(term.toLowerCase());
        if (index === undefined || linked.has(index)) return term;
        linked.add(index);
        return '<button type="button" data-glossary-term="' + index + '" aria-haspopup="dialog" aria-controls="' + popupId + '">' + term + '</button>';
      });
      return updated === prose ? paragraph : "<p>" + updated + "</p>";
    });
  }
  return study.sections.map(section => ({
    ...section,
    intro: annotate(section.intro),
    blocks: section.blocks.map(block => {
      if (block.kind !== "text") return block;
      const html = annotate(block.html);
      return html === block.html ? block : { ...block, html };
    }),
  }));
}
