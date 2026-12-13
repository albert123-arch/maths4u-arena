import { parseDocument } from "htmlparser2";
import { appendChild, findAll, getOuterHTML, removeElement, replaceElement, textContent } from "domutils";
import { protectMathHtml } from "./math-markup.mjs";

type Node = ReturnType<typeof parseDocument>["children"][number];
type Element = ReturnType<typeof findAll>[number];
type Column = "question" | "commentary" | "answer" | "marks" | "part-total" | "total" | "guidance";
const names: Record<Column, string> = { question: "Question", commentary: "Commentary", answer: "Solution",
  marks: "Marks", "part-total": "Part total", total: "Total", guidance: "Guidance" };
const columns: Record<string, Column> = {
  question: "question", qu: "question", quno: "question", qnpart: "question", qn: "question",
  commentary: "commentary", solution: "answer", answer: "answer", marks: "marks",
  partmark: "part-total", partmarks: "part-total", partialmarks: "marks", total: "total", guidance: "guidance",
};
const isElement = (node: Node): node is Element => node.type === "tag";
function element(html: string) { return findAll(() => true, parseDocument(html).children)[0]; }
function addClass(node: Element, ...classes: string[]) {
  node.attribs.class = [...new Set([...(node.attribs.class ?? "").split(/\s+/).filter(Boolean), ...classes])].join(" ");
}
function cellChildren(row: Element) { return row.children.filter(isElement).filter(c => c.name === "td" || c.name === "th"); }

/** Presentation only. Never infer answers/marks or edit the saved source/revision. */
export function prepareArchiveMarkSchemeHtml(raw: string) {
  if (!raw.trim()) return "";
  const doc = parseDocument(protectMathHtml(raw));
  for (const note of findAll(node => (node.attribs.class ?? "").split(/\s+/).includes("archive-ms-note"), doc.children)) {
    removeElement(note);
  }
  for (const table of findAll(node => node.name === "table", doc.children)) {
    const head = table.children.filter(isElement).find(node => node.name === "thead");
    const header = head && findAll(node => node.name === "tr", head.children)[0];
    const headerCells = header ? cellChildren(header) : [];
    let roles = headerCells.map(cell => columns[textContent(cell).toLowerCase().replace(/[^a-z]/g, "")]);
    if (!roles.length) {
      const layout = table.attribs.class ?? "";
      roles = layout.includes("legacy6") ? ["question", "commentary", "answer", "marks", "part-total", "total"]
        : layout.includes("modern4") ? ["question", "answer", "marks", "guidance"]
        : layout.includes("plain3") || layout.includes("three") ? ["question", "answer", "marks"] : [];
    }
    if (!roles.length || roles.some(role => !role)) continue;
    const layout = roles.length === 6 ? "legacy6" : roles.length === 4 ? "modern4"
      : (table.attribs.class ?? "").includes("plain3") ? "plain3" : "three";
    addClass(table, "archive-ms", "archive-ms-" + layout);
    table.attribs.role = "table";
    for (const cell of headerCells) cell.attribs.role = "columnheader";
    let bodies = table.children.filter(isElement).filter(node => node.name === "tbody");
    if (!bodies.length) bodies = [table];
    let currentPart = "";
    for (const body of bodies) {
      const rows = body.children.filter(isElement).filter(node => node.name === "tr");
      // Older schemes can print several subtotals under a single merged question number.
      // Only consider the trailing column of unheaded schemes, never numeric answer cells.
      const first = rows.length ? cellChildren(rows[0])[0] : undefined;
      const mergedQuestion = rows.length > 1 && Number(first?.attribs.rowspan) === rows.length;
      const printedSubtotals = mergedQuestion && !headerCells.length && roles.length <= 4 && rows.filter(row => {
        const last = cellChildren(row).at(-1);
        return last && /^\[\d+\]$/.test(textContent(last).trim());
      }).length > 1;
      const spans = Array<number>(roles.length).fill(0);
      for (const row of rows) {
        row.attribs.role = "row";
        let column = 0, startsPart = false;
        for (const cell of cellChildren(row)) {
          while (spans[column]) column++;
          const colspan = Math.max(1, Number(cell.attribs.colspan) || 1);
          const rowspan = Math.max(1, Number(cell.attribs.rowspan) || 1);
          let role = roles[column];
          if (!role || column + colspan > roles.length) continue;
          const value = textContent(cell).trim();
          if (role === "question" && value) { startsPart = value !== currentPart; currentPart = value; }
          // Historical three-column grids label both criteria and totals "Part Marks".
          if (role === "part-total" && /(?:^|\s|>)(?:M|A|B|DM|DB)\d/i.test(value)) role = "marks";
          const explicitTotal = role === "marks" && /^total\s*:\s*\d+$/i.test(value);
          const bracketed = /^\[\d+\]$/.test(value);
          const lastColumnTotal = !headerCells.length && role === "guidance" && bracketed;
          if (explicitTotal) role = "total";
          else if (role === "marks" && /^\(\d+\)$/.test(value)) role = "part-total";
          else if (lastColumnTotal || (role === "marks" && (bracketed || /^\d+$/.test(value)))) {
            role = (bracketed && printedSubtotals) || /[a-z]\)/i.test(currentPart) ? "part-total" : "total";
          }
          addClass(cell, "archive-ms-" + role, ...(!value ? ["archive-ms-empty"] : []));
          // The cell text already supplies this label. Avoid announcing it twice on mobile.
          if (!explicitTotal) cell.attribs["data-ms-label"] = names[role];
          cell.attribs.role = role === "question" ? "rowheader" : "cell";
          const inner = element('<div class="archive-ms-cell"></div>');
          for (const child of [...cell.children]) appendChild(inner, child);
          appendChild(cell, inner);
          for (let offset = 0; offset < colspan; offset++) spans[column + offset] = rowspan;
          column += colspan;
        }
        for (let i = 0; i < spans.length; i++) spans[i] = Math.max(0, spans[i] - 1);
        addClass(row, startsPart ? "archive-ms-row-start" : "archive-ms-row-continuation");
      }
    }
    const parent = table.parent;
    if (parent && isElement(parent) && (parent.attribs.class ?? "").split(/\s+/).includes("table-scroll")) {
      addClass(parent, "archive-ms-scroll");
    } else {
      const scroll = element('<div class="archive-ms-scroll"></div>');
      replaceElement(table, scroll); appendChild(scroll, table);
    }
  }
  return '<div class="archive-ms-view">' + getOuterHTML(doc, { encodeEntities: false }) + "</div>";
}
