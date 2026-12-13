import test from "node:test";
import assert from "node:assert/strict";
import { parseDocument } from "htmlparser2";
import { findAll, textContent } from "domutils";
import { prepareArchiveMarkSchemeHtml } from "../src/lib/exam-archive-ms-layout";
import { renderArchiveMarkScheme, renderContent } from "../src/lib/content";

const six = '<table class="archive-ms-legacy6"><thead><tr><th>Qu No</th><th>Commentary</th><th>Solution</th><th>Marks</th><th>Part Mark</th><th>Total</th></tr></thead><tbody>'
  + '<tr><th rowspan="2">(a)</th><td>Substitute.</td><td>\\(y=\\dfrac12\\)</td><td>M1</td><td></td><td></td></tr>'
  + '<tr><td></td><td>\\(x=3\\)</td><td>A1 FT</td><td>2</td><td>[2]</td></tr></tbody></table>';
const four = '<table><thead><tr><th>Question</th><th>Answer</th><th>Marks</th><th>Guidance</th></tr></thead>'
  + '<tbody><tr><th rowspan="2">1(a)</th><td>\\(x&lt;3\\)</td><td>M1</td><td>Use the restriction.</td></tr>'
  + '<tr><td></td><td>1</td><td></td></tr></tbody>'
  + '<tbody><tr><th>1(b)</th><td colspan="3">Alternative method.</td></tr></tbody></table>';

test("six source columns and merged cells receive the correct mobile roles", () => {
  const html=prepareArchiveMarkSchemeHtml(six);
  const doc=parseDocument(html),rows=findAll(n=>n.name==="tr",findAll(n=>n.name==="tbody",doc.children)[0].children);
  assert.match(html,/role="table"/);
  const cells=findAll(n=>n.name==="td"||n.name==="th",rows[1].children);
  assert.deepEqual(cells.map(c=>c.attribs["data-ms-label"]),["Commentary","Solution","Marks","Part total","Total"]);
  assert.equal(cells[2].children.filter(n=>n.type==="tag").length,1);
  assert.equal(textContent(cells[2]),"A1 FT");
  assert.match(html,/rowspan="2"/);
});

test("native four-column MS, multiple row groups and alternative-method colspans remain intact",()=>{
  const html=renderArchiveMarkScheme(four);
  assert.match(html,/archive-ms-modern4/);
  assert.match(html,/colspan="3"/);
  assert.match(html,/data-ms-label="Part total"/);
  assert.equal(findAll(n=>n.name==="tbody",parseDocument(html).children).length,2);
  assert(!/katex-error/.test(html));
});

test("editorial source notes disappear from cards while original marking guidance stays visible",()=>{
  const raw=six+'<div class="archive-ms-note"><h4>Maths4U source note</h4><p>Each alternative has a maximum of 14 marks.</p></div>';
  assert(!/source note|Each alternative/.test(renderArchiveMarkScheme(raw)));
  assert.match(renderArchiveMarkScheme(raw),/Substitute/);
  assert.match(raw,/Maths4U source note/);
});

test("unescaped inequalities are protected before the table DOM is parsed",()=>{
  const html=renderArchiveMarkScheme(four.replace("x&lt;3","x<3"));
  assert(!/katex-error/.test(html));
  assert.match(html,/annotation encoding="application\/x-tex">x&lt;3/);
});

test("MS display does not guess columns for unrelated tables or change other content",()=>{
  const raw='<table><tr><td>Unclassified source text</td></tr></table>';
  assert(!prepareArchiveMarkSchemeHtml(raw).includes('role="cell"'));
  assert.equal(renderContent("<p>Other lesson.</p>"),"<p>Other lesson.</p>");
  assert(!renderArchiveMarkScheme(six+'<script>alert(1)</script><img src="https://example.com/a.png">').includes("<img"));
  assert(!renderArchiveMarkScheme(six+'<script>alert(1)</script>').includes("<script"));
  const image='<img src="/api/files/test_ms_image" alt="Existing private image">';
  assert(renderContent(image).includes("<img"));
  assert(!renderArchiveMarkScheme(six+image).includes("<img"));
});

test("historical Part Marks headers keep criterion codes separate from totals", () => {
  const raw='<table class="archive-ms-three"><thead><tr><th>Qu</th><th>Solution</th><th>Part Marks</th></tr></thead>'
    +'<tbody><tr><th rowspan="3">2</th><td>Find fractions.</td><td>M1 A1</td></tr>'
    +'<tr><td>Sum to infinity.</td><td>B1<br>[1]</td></tr>'
    +'<tr><td>Subtotal.</td><td>[3]</td></tr></tbody></table>';
  const rendered=renderArchiveMarkScheme(raw),doc=parseDocument(rendered);
  assert.match(rendered,/>Part Marks</);
  const cells=findAll(n=>(n.attribs.class??"").split(/\s+/).includes("archive-ms-marks"),doc.children);
  assert.equal(cells.length,2);
  assert.equal(cells[0].attribs["data-ms-label"],"Marks");
  assert.match(textContent(cells[1]),/B1/);
  const totals=findAll(n=>(n.attribs.class??"").split(/\s+/).includes("archive-ms-part-total"),doc.children);
  assert.equal(totals.length,1);
  assert.equal(textContent(totals[0]),"[3]");
});

test("unheaded MS keep each printed subtotal next to its criterion without adding a column", () => {
  const raw = '<table class="archive-ms-modern4"><tbody>'
    + '<tr><td rowspan="2">3</td><td>First step</td><td>M1 A1</td><td>[2]</td></tr>'
    + '<tr><td>Check</td><td>B1 FT</td><td>[1]</td></tr></tbody></table>';
  const doc = parseDocument(renderArchiveMarkScheme(raw));
  const cells = findAll(n => n.name === "td", doc.children);
  assert.deepEqual(cells.map(c => c.attribs["data-ms-label"]),
    ["Question", "Solution", "Marks", "Part total", "Solution", "Marks", "Part total"]);
  assert.deepEqual(cells.map(textContent), ["3", "First step", "M1 A1", "[2]", "Check", "B1 FT", "[1]"]);
  assert.equal(cells[0].attribs.rowspan, "2");
  const named = parseDocument(renderArchiveMarkScheme(four.replace("Use the restriction.", "[2]")));
  const guidance = findAll(n => n.attribs["data-ms-label"] === "Guidance", named.children);
  assert.equal(textContent(guidance[0]), "[2]");
});

test("three-column MS distinguish subtotals, a single total and a total already labelled in the source", () => {
  const sample = (values: string[]) => {
    const rows = values.map((v, i) =>
      '<tr>' + (i ? "" : '<td rowspan="' + values.length + '">4</td>') + '<td></td><td>' + v + '</td></tr>').join("");
    const doc = parseDocument(renderArchiveMarkScheme('<table class="archive-ms-three"><tbody>' + rows + '</tbody></table>'));
    return findAll(n => n.name === "td" && /archive-ms-(?:total|part-total)/.test(n.attribs.class), doc.children)
      .map(c => [textContent(c), c.attribs["data-ms-label"]]);
  };
  assert.deepEqual(sample(["[4]", "[2]"]), [["[4]", "Part total"], ["[2]", "Part total"]]);
  assert.deepEqual(sample(["[6]"]), [["[6]", "Total"]]);
  assert.deepEqual(sample(["(4)", "(2)", "Total: 6"]), [["(4)", "Part total"], ["(2)", "Part total"], ["Total: 6", undefined]]);
  const separate = '<table class="archive-ms-three"><tbody>'
    + '<tr><td>1</td><td>First</td><td>[2]</td></tr><tr><td>2</td><td>Second</td><td>[3]</td></tr></tbody></table>';
  const totals = findAll(n => n.attribs["data-ms-label"] === "Total", parseDocument(renderArchiveMarkScheme(separate)).children);
  assert.deepEqual(totals.map(textContent), ["[2]", "[3]"]);
});
