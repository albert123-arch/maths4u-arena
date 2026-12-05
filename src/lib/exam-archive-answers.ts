import { parseDocument } from "htmlparser2";
import { findAll, textContent } from "domutils";

type Node = ReturnType<typeof parseDocument>["children"][number];
type AnswerSource = {
  texts: { answer?: string | null }[];
  parts: { texts: { answer?: string | null }[] }[];
};

function meaningful(node: Node) {
  return node.type !== "text" || node.data.trim().length > 0;
}

export function splitArchiveSolution(raw: string | null | undefined) {
  const solution = raw ?? "";
  const document = parseDocument(solution, { withStartIndices: true, withEndIndices: true, decodeEntities: false });
  const summaries = findAll(node => {
    if (node.name !== "p") return false;
    const first = node.children.find(meaningful);
    if (!first) return false;
    if (first.type === "text") return /^(?:final\s+)?answers?\s*:\s*\S/i.test(textContent(node).trim());
    return textContent(node).trim() !== textContent(first).trim()
      && first.type === "tag" && ["strong", "b"].includes(first.name)
      && /^(?:final\s+)?answers?\s*:?\s*$/i.test(textContent(first).trim());
  }, document.children);
  if (!summaries.length) return { answer: "", solution };

  const answers: string[] = [];
  let remainder = "";
  let start = 0;
  for (const node of summaries) {
    if (node.startIndex === null || node.endIndex === null) continue;
    const siblings = node.parent?.children ?? [];
    const position = siblings.indexOf(node);
    const heading = siblings.slice(0, position).reverse().find(sibling =>
      sibling.type === "tag" && /^h[2-6]$/.test(sibling.name));
    if (heading?.type === "tag" && /^(?:Part\s+\(|Source extract\s+\d+)/i.test(textContent(heading).trim())
        && heading.startIndex !== null && heading.endIndex !== null) {
      answers.push(solution.slice(heading.startIndex, heading.endIndex + 1));
    }
    answers.push(solution.slice(node.startIndex, node.endIndex + 1));
    remainder += solution.slice(start, node.startIndex);
    start = node.endIndex + 1;
  }
  remainder += solution.slice(start);
  const remainingText = textContent(parseDocument(remainder)).trim();
  return {
    answer: answers.join("\n"),
    solution: remainingText || /\[\[diagram:|<img\b/i.test(remainder) ? remainder : "",
  };
}

export function archiveVersionAnswer(version: AnswerSource | undefined) {
  const answer = version?.texts[0]?.answer?.trim();
  if (answer) return answer;
  const parts = version?.parts ?? [];
  if (!parts.length || parts.some(part => !part.texts[0]?.answer?.trim())) return "";
  return parts.map((part, index) => {
    const value = part.texts[0].answer!;
    if (parts.length === 1) return value;
    const label = parts.length <= 26 ? "(" + String.fromCharCode(97 + index) + ")" : String(index + 1);
    return "<section><h4>" + label + "</h4>" + value + "</section>";
  }).join("\n");
}
