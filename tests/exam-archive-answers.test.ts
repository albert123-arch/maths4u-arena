import test from "node:test";
import assert from "node:assert/strict";
import { archiveVersionAnswer, splitArchiveSolution } from "../src/lib/exam-archive-answers";

test("an explicit answer summary is returned without the worked solution", () => {
  const answer = String.raw`<p><strong>Answer:</strong> \(x=\frac{2}{3}\).</p>`;
  const working = String.raw`<p>Divide both sides by 3 to obtain \(x=\frac{2}{3}\).</p>`;
  assert.deepEqual(splitArchiveSolution(answer + working), { answer, solution: working });
});

test("separating a summary preserves exact source markup, entities and formula delimiters", () => {
  const answer = String.raw`<p><b>Final answers:</b> \(a&lt;x\le b\), \(C=\{1,2\}\).</p>`;
  const working = String.raw`<div class="exam-content"><p>\[\begin{pmatrix}1&amp;2\\3&amp;4\end{pmatrix}\]</p></div>`;
  assert.deepEqual(splitArchiveSolution(answer + working), { answer, solution: working });
});

test("answers from combined source extracts retain their part labels", () => {
  const first = "<h4>Part (a)</h4><p><strong>Answer:</strong> 5.</p>";
  const second = "<h4>Part (b)</h4><p><strong>Answer:</strong> 9.</p>";
  const result = splitArchiveSolution("<div>" + first + "<p>Working A.</p>" + second + "<p>Working B.</p></div>");
  assert.equal(result.answer.replace(/>\s+</g, "><"), (first + second).replace(/>\s+</g, "><"));
  assert.equal(result.solution, "<div><h4>Part (a)</h4><p>Working A.</p><h4>Part (b)</h4><p>Working B.</p></div>");
});

test("unlabelled calculations and instructions never become guessed short answers", () => {
  for (const working of [
    "<p>The answer can be found by factoring.</p>",
    String.raw`<p>Finally, \(x=3\).</p>`,
    String.raw`<p>\(\boxed{x=3}\)</p>`,
    "<p><strong>Answer the following question.</strong></p>",
    "<p><strong>Answer:</strong></p>",
    "<p>Answer: </p>",
  ]) assert.deepEqual(splitArchiveSolution(working), { answer: "", solution: working });
});

test("a summary-only source does not advertise an empty worked solution", () => {
  const answer = "<p>Answer: 12.</p>";
  assert.deepEqual(splitArchiveSolution("<div>" + answer + "</div>"), { answer, solution: "" });
  assert.deepEqual(splitArchiveSolution(null), { answer: "", solution: "" });
});

test("a stored whole-question answer takes precedence over per-part answers", () => {
  assert.equal(archiveVersionAnswer({
    texts: [{ answer: "Whole answer" }], parts: [{ texts: [{ answer: "Part answer" }] }],
  }), "Whole answer");
});

test("all stored part answers can be shown independently of the method", () => {
  assert.equal(archiveVersionAnswer({
    texts: [{ answer: null }],
    parts: [{ texts: [{ answer: "<p>5</p>" }] }, { texts: [{ answer: "<p>9</p>" }] }],
  }), "<section><h4>(a)</h4><p>5</p></section>\n<section><h4>(b)</h4><p>9</p></section>");
});

test("an incomplete set of part answers never appears as a complete answer", () => {
  assert.equal(archiveVersionAnswer({
    texts: [], parts: [{ texts: [{ answer: "5" }] }, { texts: [{ answer: "" }] }],
  }), "");
  assert.equal(archiveVersionAnswer(undefined), "");
});
