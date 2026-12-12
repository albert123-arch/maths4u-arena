import assert from "node:assert/strict";
import test from "node:test";
import { studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { stageSevenLessonNumbers, stageSevenMatch, stageSevenPath } from "../src/lib/stage-seven-navigation";
import { stageSevenTopics } from "../src/lib/stage-seven-search-index";

test("Year 7 search covers every glossary and only links to visible first practice variants", () => {
  assert.equal(stageSevenLessonNumbers.size, 31);
  for (const id of stageSevenLessonNumbers.keys()) {
    const topic = packageTopic(id)!;
    const { study } = studyLayout(id, topic.version, false)!;
    const practice = new Set(contentPackage(topic.packageKey!, topic.version).questions
      .filter(q => q.collection === "short" && q.id.startsWith(id + "-") && q.id.endsWith("-0")).map(q => q.id));
    const topics = stageSevenTopics(id, practice);
    assert(topics.some(t => t.uid), id);
    for (const entry of topics) {
      assert(study.sections.some(section => section.id === entry.section), id + "#" + entry.section);
      if (entry.uid) assert(practice.has(entry.uid));
      assert.deepEqual(Object.keys(entry).sort(), entry.uid ? ["aliases", "label", "section", "uid"] : ["aliases", "label", "section"]);
      assert.doesNotMatch(entry.label + entry.aliases, /[а-яё]/i);
    }
    for (const { term } of study.glossary) {
      assert.equal(stageSevenMatch(term, topic.title, topics)?.rank, 1, id + " " + term);
    }
    const blocked = stageSevenTopics(id, new Set());
    assert(blocked.every(entry => !("uid" in entry)), id);
    assert.deepEqual(blocked, topics.map(({ label, section, aliases }) => ({ label, section, aliases })));
  }
});

test("specific concepts beat partial matches and unsupported questions have no shortcut", () => {
  const lessons = Array.from(stageSevenLessonNumbers, ([id, number]) => {
    const title = packageTopic(id)!.title;
    const topics = stageSevenTopics(id, new Set([1, 2, 3, 4].map(n => id + "-P0" + n + "-0")));
    return { number, title, topics };
  });
  function search(term: string) {
    return lessons.flatMap(({ number, title, topics }) => {
      const match = stageSevenMatch(term, title, topics);
      return match ? [{ number, ...match }] : [];
    }).sort((a, b) => a.rank - b.rank);
  }
  for (const [term, number, section, suffix] of [
    ["LCM", "1.4", "multiples", "P02-0"], ["hcf", "1.4", "factors", "P01-0"],
    ["percentages", "4.1", "percentages", "P03-0"], ["%", "4.1", "percentages", "P03-0"],
    ["median", "8.5", "median", "P02-0"], ["Mean", "8.5", "mean", "P01-0"],
    ["symmetry", "3.1", "mirror", "P02-0"], ["rotation", "7.2", "rotation", "P02-0"],
  ]) {
    const first = search(term)[0];
    assert.equal(first.number, number, term);
    assert.equal(first.topic?.section, section);
    assert(first.topic?.uid?.endsWith(suffix));
  }
  assert.deepEqual(search("lines").slice(0, 2).map(result => result.number), ["3.6", "6.3"]);
  assert.equal(search("mode")[0].topic?.section, "mode-range");
  assert.equal(search("mode")[0].topic?.uid, undefined);
  assert.equal(search("medi")[0].number, "8.5");
});

test("forward links reach a real section and keep the previous lesson separate", () => {
  for (const [from, to, section, previous] of [
    ["polygons-symmetry", "transformations", "reflection", "equations-inequalities"],
    ["ratio-proportion", "scales-coordinates", "scale", "calculating-fractions"],
  ]) {
    const id = "lower-0862-s7-" + from, target = "lower-0862-s7-" + to;
    const { study } = studyLayout(id, packageTopic(id)!.version)!;
    assert.equal(study.related?.[0].href, stageSevenPath + "/topics/" + target + "#" + section);
    assert(study.previousTopic?.href.endsWith("/lower-0862-s7-" + previous));
    assert(studyLayout(target, packageTopic(target)!.version)?.study.sections.some(s => s.id === section));
  }
});
