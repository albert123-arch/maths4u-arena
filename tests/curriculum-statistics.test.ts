import assert from "node:assert/strict";
import test from "node:test";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { bankRevision, packageTopic } from "../src/lib/content-package-content";
import { renderContent } from "../src/lib/content";
import { furtherStatisticsPreparation } from "../src/lib/further-statistics-preparation";
import { cambridge9709 } from "../src/lib/curriculum-routes";
import { readSquareDevice } from "../src/lib/square-device-progress";

test("the Further Statistics pathway covers the five Paper 6 sections with rendered diagnostics", () => {
  const units = furtherStatisticsPreparation();
  assert.deepEqual(units.map(unit => unit.code), ["6.1", "6.2", "6.3", "6.4", "6.5"]);
  for (const unit of units) {
    for (const markup of [unit.question, unit.answer, unit.method]) {
      assert.doesNotMatch(markup, /katex-error|\\ley\b|[\t]imes/);
    }
    assert.match(unit.answer, /class="katex"/);
    assert.match(unit.link.href, /^\/courses\/maths4u-9231-statistics\/topics\//);
  }
  assert.deepEqual(cambridge9709.routes.map(route => [...route.papers]), [[1, 4], [1, 5], [1, 2], [1, 3, 4, 5], [1, 3, 5, 6]]);
});

test("historical 9231 MF19 checks keep their required sections, statistic and decision", () => {
  const version = "1.0.0";
  const examples = [
    ["signed", "normal", "mf19-one-sample-boundary", "4", "3"],
    ["paired", "normal", "mf19-matched-pairs-boundary", "6", "3"],
    ["rank_sum", "approximation", "mf19-rank-sum-boundary", "14", "12"],
  ];
  for (const [lesson, section, check, statistic, cutoff] of examples) {
    const id = "stats_nonparam_" + lesson;
    const layout = studyLayout(id, version)!;
    assert.equal(layout.study.sections.find(item => item.id === section)?.requirementStatus, "required");
    assert(layout.examples.some(example => example.title.includes("MF19") && example.steps.length >= 3));
    assert.equal(gradeStudyCheck(id, check, { statistic, cutoff, decision: "B" }, version)?.status, "correct");
    assert.equal(gradeStudyCheck(id, check, { statistic, cutoff, decision: "A" }, version)?.status, "retry");
  }
  assert.equal(studyLayout("stats_nonparam_sign", version)!.study.sections.find(section => section.id === "normal")?.requirementStatus, "required");
  assert.equal(gradeStudyCheck("stats_nonparam_rank_sum", "choose-design-and-assumptions", {
    asymmetric: "A", pairedMedian: "B", independentMedian: "C", pairedMean: "D", independentMean: "E",
  }, version)?.status, "correct");
});

test("owner-reviewed normal approximations remain core in their dedicated lessons", () => {
  const version = "1.1.0";
  for (const id of ["stats_nonparam_paired_sign", "stats_nonparam_signed_normal", "stats_nonparam_rank_normal"]) {
    const layout = studyLayout(id, version)!;
    assert(layout);
    assert(layout.study.sections.every(section => section.level === "core"), id);
    const text = JSON.stringify(layout);
    assert.match(text, /normal/i, id);
    assert.match(text, /continuity|half.unit/i, id);
    assert(layout.examples.some(example => example.steps.length >= 3), id);
    assert(layout.study.sections.some(section => section.blocks.some(block => block.kind === "check")), id);
  }
});

test("the CDF corrections preserve the preceding bank and render less-than-or-equal in every repaired solution", () => {
  const revision = bankRevision("9231-stats-crv","1.0.2")!;
  assert.equal(revision.changed.size, 9);
  assert.deepEqual(revision.current.questions.map(q => q.id), revision.previous.questions.map(q => q.id));
  for (const original of revision.changed.values()) {
    const previous = revision.previous.questions.find(question => question.id === original.id)!;
    const current = revision.current.questions.find(question => question.id === original.id)!;
    assert.match(previous.solution_html, /\\ley\^/);
    assert.deepEqual(current.fields, previous.fields);
    const rendered = renderContent(current.solution_html);
    assert.doesNotMatch(rendered, /katex-error/);
    assert.match(rendered, /≤/);
  }
  const rendered = studyLayout("stats_crv_piecewise","1.0.2")!.examples.flatMap(example => example.steps).join("");
  assert.match(rendered, /X\\le y/);
  assert.doesNotMatch(rendered, /katex-error/);
});

test("a second reviewed correction retains device evidence from the earlier notation revision", () => {
  const topic = packageTopic("orig_9709_p3_de_separation", "1.0.2")!;
  assert.deepEqual(topic.compatibleVersions, ["1.0.1", "1.0.0"]);
  const event = {
    eventKey: "before-audit", uid: "earlier-question", answers: { answer: "1" }, helpUsed: false, at: 1000,
    result: { eventKey: "before-audit", uid: "earlier-question", family: "earlier-family", correct: true, helpUsed: false, at: 1000 },
  };
  const recovered = readSquareDevice(JSON.stringify({ version: "1.0.0", events: [event] }), topic);
  assert.deepEqual(recovered.events, [{ ...event, contentVersion: "1.0.0" }]);
  // A migrated storage container must not relabel an older event on the next read.
  const reread = readSquareDevice(JSON.stringify(recovered), topic);
  assert.deepEqual(reread.events, recovered.events);
  const explicitlyVersioned = readSquareDevice(JSON.stringify({
    version: "1.0.1", events: [{ ...event, contentVersion: "1.0.0" }],
  }), topic);
  assert.deepEqual(explicitlyVersioned.events, recovered.events);
});

test("stated significant figures render with zeroes without modifying the numerical result", () => {
  const answer = (number: string) => renderContent(`<p>Answer \\(${number}\\,\\mathrm{cm}\\) to 3 significant figures.</p>`);
  for (const [value, displayed] of [["20", "20.0"], ["0.025", "0.0250"], ["19.9516", "19.9516"]]) {
    assert(answer(value).includes(displayed + "\\,\\mathrm{cm}"));
  }
  assert(answer("1000").includes("1.00\\times10^{3}"));
  assert(!renderContent(String.raw`<p>Length is \(20\,\mathrm{cm}\).</p>`).includes("20.0"));
});
