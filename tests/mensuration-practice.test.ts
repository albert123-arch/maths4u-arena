import assert from "node:assert/strict";
import test from "node:test";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { practiceSelection, practiceSet } from "../src/lib/mensuration-practice";
import { isPublicLearningPath, isPublicLearningRoute } from "../src/lib/public-presentation";
import { squarePublicLesson } from "../src/lib/square-content";
import { igcsePaperNumbers } from "../src/lib/square-model";

const pack = contentPackage("0580-mensuration", "1.3.1");
const visible = new Map(pack.questions.map(q => [q.id, q.id]));
const topic = (key: string) => packageTopic("igcse-0580-mensuration-" + key, pack.version)!;
const first = "M4U-0580-PKG34-10-Q001";

test("Practice is one public entry with bounded, unambiguous filters", () => {
  assert.ok(isPublicLearningPath("/practice") && isPublicLearningRoute(["practice"]));
  assert.equal(isPublicLearningRoute(["practice", "solutions"]), false);
  assert.deepEqual(practiceSelection({}), { topic: "cones", paper: 1, mode: "short", item: undefined });
  for (const query of [{ course: "9709" }, { chapter: "algebra" }, { topic: "../private" },
    { paper: ["1", "2"] }, { paper: "5" }, { mode: "answers" }, { item: "" }, { source: "CAMBRIDGE" },
    { taskId: "x" }, { legacyLesson: "x" }]) assert.equal(practiceSelection(query), null);
});

test("the two sets partition each permitted paper without changing lesson order", () => {
  const totals = [0, 0, 0, 0];
  for (const l of pack.lessons) {
    const t = topic(l.key);
    for (const paper of igcsePaperNumbers) {
      const before = squarePublicLesson(t, visible, { paper });
      const seen = new Set<string>();
      for (const written of [false, true]) {
        const set = practiceSet(t, visible, paper, written);
        const expected = before.questions.filter(q => q.manual === written);
        assert.deepEqual(new Set(set?.questions.map(q => q.uid)), new Set(expected.map(q => q.uid)));
        if (!set) continue;
        assert.equal(set.initial.uid, set.questions[0].uid);
        assert.ok(set.initial.prompt);
        assert.doesNotMatch(JSON.stringify(set), /"(expected|solution_html|hint_html|marking_criteria|notes|examples|study)":/);
        for (const q of set.questions) {
          assert.equal(q.manual, written);
          assert.ok(!seen.has(q.uid));
          seen.add(q.uid);
        }
      }
      totals[paper - 1] += seen.size;
      assert.deepEqual(squarePublicLesson(t, visible, { paper }), before);
    }
  }
  assert.deepEqual(totals, [562, 648, 587, 678]);
});

test("links preserve the selected question and cannot substitute an unavailable one", () => {
  const cones = topic("cones");
  const set = practiceSet(cones, visible, 1, false)!;
  assert.deepEqual(set.questions.slice(0, 3).map(q => q.uid), [first, first.slice(0, -1) + "2", first.slice(0, -1) + "3"]);
  const last = set.questions.at(-1)!.uid;
  assert.equal(practiceSet(cones, visible, 1, false, last)?.initial.uid, last);
  const limited = new Map(visible);
  limited.delete(first);
  assert.equal(practiceSet(cones, limited, 1, false, first), null);
  assert.equal(practiceSet(cones, new Map(), 1, false), null);
  assert.equal(practiceSet(cones, visible, 1, true, first), null);
  assert.equal(practiceSet(topic("spheres"), visible, 1, false, first), null);
  assert.equal(practiceSet(topic("sectors"), visible, 1, false), null);
  assert.equal(practiceSet(topic("frustum"), visible, 3, true), null);
  const capacity = "M4U-0580-PKG34-08-Q021";
  assert.equal(practiceSet(topic("prisms"), visible, 2, true, capacity), null);
  assert.equal(practiceSet(topic("prisms"), visible, 4, true, capacity)?.initial.uid, capacity);
});

test("the five Types of number sets retain all public tasks, without invented paper labels",()=>{
  const types=contentPackage("0580-number-types","1.2.0");
  const allowed=new Map(types.questions.map(q=>[q.id,q.id]));
  assert.deepEqual(practiceSelection({chapter:"number-types"}),{topic:"classify",mode:"short",paper:undefined,item:undefined});
  assert.equal(practiceSelection({chapter:"number-types",paper:"2"}),null);
  assert.equal(practiceSelection({chapter:["number-types"]}),null);
  const seen=new Set<string>();
  for(const lesson of types.lessons) {
    const t=packageTopic(lesson.id,types.version)!;
    const before=squarePublicLesson(t,allowed,{});
    assert.equal(practiceSet(t,allowed,1,false),null);
    for(const written of [true,false]) {
      const set=practiceSet(t,allowed,undefined,written)!;
      const expected=before.questions.filter(q=>q.manual===written);
      assert.deepEqual(set.questions.map(q=>q.uid),expected.map(q=>q.uid));
      assert.equal(set.initial.uid,expected[0].uid);
      assert.equal(practiceSet(t,new Map(),undefined,written),null);
      assert.equal(practiceSet(t,allowed,undefined,written,first),null);
      for(const q of set.questions) {
        assert.ok(!seen.has(q.uid));
        seen.add(q.uid);
      }
    }
  }
  assert.equal(seen.size,248);
});
