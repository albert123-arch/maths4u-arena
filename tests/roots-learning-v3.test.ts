import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import baseline from "../content/original/9231-fp1/roots-v1.json";
import edition from "../content/original/9231-fp1/roots-learning-v3.json";
import study from "../content/original/9231-fp1/roots-study-v3.json";
import { reviseLearningChapter } from "../src/lib/content-package-revision";
import { contentPackage, packageTopic, questionPackageVersion } from "../src/lib/content-package-content";
import { checkExact, monicEquationFeedback, type ExactField } from "../src/lib/exact-answer";
import { gradeStudyCheck, studyLayout, studyRevision, studyCheckSolution } from "../src/lib/authored-study";
import { squarePublicLesson, gradeSquare, questionsForTopic } from "../src/lib/square-content";
import { packageTask } from "../src/lib/content-packages";
import { automaticPoints } from "../src/lib/works";

const pack = contentPackage("9231-fp1-roots", "1.1.0");
test("owner edition preserves all 62 authored questions and stable URLs, retiring only the named 32 training identities", () => {
  const previous = contentPackage(pack.key, "1.0.2");
  assert.deepEqual(previous, baseline);
  assert.equal(pack.version, "1.1.0");
  assert.equal(pack.lessons.length, 8);
  assert.equal(pack.questions.length, 126);
  assert.equal(edition.retiredQuestions.length, 32);
  assert.deepEqual(pack.questions.filter(q => q.collection === "exam"), previous.questions.filter(q => q.collection === "exam"));
  for (const lesson of previous.lessons) {
    assert(pack.lessons.some(l => l.id === lesson.id && l.key === lesson.key));
    assert.equal(packageTopic(lesson.id)!.path, packageTopic(lesson.id, previous.version)!.path);
  }
  const ids = new Set(edition.retiredQuestions);
  for (const q of previous.questions) {
    assert.equal(ids.has(q.id), q.collection !== "exam");
    assert.equal(pack.questions.some(n => n.id === q.id), !ids.has(q.id));
    if (!ids.has(q.id)) assert.equal(questionPackageVersion(pack, q.id), previous.version);
  }
  for (const q of edition.questions) {
    assert(!previous.questions.some(old => old.id === q.id || old.family_uid === q.family_uid));
    assert.equal(questionPackageVersion(pack, q.id), pack.version);
  }
  assert.deepEqual(packageTopic(previous.lessons[0].id, pack.version)!.compatibleVersions, ["1.0.2", "1.0.1", "1.0.0"]);
  assert.equal(createHash("sha256").update(readFileSync("content/original/9231-fp1/roots-source-v3.md")).digest("hex"), edition.sourceMarkdownSha256);
});

test("learning editions cannot retire examinations, reuse identities, drop old lessons or alter their keys", () => {
  assert.throws(() => reviseLearningChapter(baseline, { ...edition, retiredQuestions: [baseline.questions.find(q => q.collection === "exam")!.id] }), /PROTECTED_QUESTION/);
  assert.throws(() => reviseLearningChapter(baseline, { ...edition, retiredQuestions: ["unknown"] }), /PROTECTED_QUESTION/);
  assert.throws(() => reviseLearningChapter(baseline, { ...edition, retiredQuestions: [...edition.retiredQuestions, edition.retiredQuestions[0]] }), /EDITION_INVALID/);
  assert.throws(() => reviseLearningChapter(baseline, { ...edition, questions: [{ ...edition.questions[0], id: edition.retiredQuestions[0] }, ...edition.questions.slice(1)] }), /COLLISION/);
  assert.throws(() => reviseLearningChapter(baseline, { ...edition, lessons: edition.lessons.filter(l => l.id !== baseline.lessons[0].id) }));
  assert.throws(() => reviseLearningChapter(baseline, { ...edition, lessons: edition.lessons.map(l => l.id === baseline.lessons[0].id ? { ...l, key: "other-key" } : l) }));
});

test("monic is opt-in and accepts either equation orientation, rearrangement and factored monic polynomials", () => {
  const f: ExactField = { key: "equation", label: "Monic equation", type: "equation", variables: ["y"], expected: "y^2-5*y+6", form: "monic" };
  for (const input of ["y² − 5y + 6 = 0", "0=(y-2)(y-3)", "y^2=5y-6", "(2y^2-10y+12)/2"]) assert(checkExact(f, input), input);
  for (const input of ["2y^2-10y+12=0", "0=-y^2+5y-6", "y^2-5y+7", "0=0"]) assert(!checkExact(f, input), input);
  assert.match(monicEquationFeedback(f, "2y^2-10y+12=0")!, /correct roots.*monic/);
  assert.equal(monicEquationFeedback(f, "y^2-5y+7=0"), undefined);
  assert(checkExact({ ...f, form: undefined }, "2y^2-10y+12=0"));
  const q = pack.questions.find(q => q.fields.some(f => f.form === "monic"))!;
  const answers = Object.fromEntries(q.fields.map(f => [f.key, String(f.expected)]));
  const field = q.fields.find(f => f.form === "monic")!;
  const input = "2*(" + field.expected + ")=0";
  const result = gradeSquare({ ...q, provenance: undefined }, { ...answers, [field.key]: input });
  assert(!result.correct && !result.fields[field.key].formatError);
  assert.match(result.fields[field.key].message, /monic/);
  const part = packageTask(pack, q).parts[q.fields.indexOf(field)];
  const saved = { ...part, acceptedAnswers: part.acceptedAnswers.map(value => ({ value })), options: [], numericAnswer: null };
  assert.equal(automaticPoints(saved as never, { value: input }, q.id), 0);
  assert.equal(automaticPoints(saved as never, { value: String(field.expected) }, q.id), 1);
});

test("all 53 study checkpoints grade complete results, reject each wrong or absent field, and render their original working", () => {
  let checks = 0, examples = 0, advanced = 0;
  for (const [lessonId, lesson] of Object.entries(study)) {
    const forms = [...lesson.sections.flatMap(s => s.blocks.filter(b => b.kind === "check")), ...lesson.extraPractice] as { id: string; prompt: string; fields: ExactField[]; solution: string }[];
    examples += lesson.examples.length; advanced += lesson.extraPractice.length;
    assert.equal(lesson.description.length <= 160, true);
    assert.equal(studyLayout(lessonId)!.examples.length, 3);
    const publicData = JSON.stringify(squarePublicLesson(packageTopic(lessonId)!));
    assert(!publicData.includes('"expected"'));
    assert(!publicData.includes("katex-error"));
    for (const form of forms) {
      checks++;
      const answers = Object.fromEntries(form.fields.map(f => [f.key, String(f.expected)]));
      assert.equal(gradeStudyCheck(lessonId, form.id, answers)?.status, "correct", form.id);
      for (const f of form.fields) {
        const wrong = f.type === "choice" ? Object.keys(f.options!).find(k => k !== f.expected)! : "999";
        assert.notEqual(gradeStudyCheck(lessonId, form.id, { ...answers, [f.key]: wrong })?.status, "correct", form.id);
        const missing = { ...answers }; delete missing[f.key];
        assert.equal(gradeStudyCheck(lessonId, form.id, missing)?.status, "format", form.id);
        if (f.key === "s1" || /^sminus\d+$/.test(f.key)) {
          const label = f.key.replace("sminus", "S_{-") + (f.key.startsWith("sminus") ? "}" : "");
          assert.equal(gradeStudyCheck(lessonId, form.id, { ...answers, [f.key]: label + " = " + f.expected })?.status, "correct", form.id);
        }
        if (f.form === "monic") assert.match(gradeStudyCheck(lessonId, form.id, { ...answers, [f.key]: "3*(" + f.expected + ")=0" })!.feedback, /monic/);
      }
      if (/show that|explain|prove/i.test(form.prompt)) assert.match(form.prompt, /paper|derivation|working/i, form.id);
      assert(!form.solution.includes("katex-error"));
    }
    for (const value of Object.values(studyRevision(lessonId)!)) assert(!value.includes("katex-error"));
    assert(!/\$|MATHSFOURSLOT/.test(JSON.stringify(lesson)), lessonId);
  }
  assert.equal(checks, 53); assert.equal(advanced, 29); assert.equal(examples, 24);
});

test("every new practice family has a genuinely changed paired variant and accepts natural equation forms", () => {
  for (const lesson of pack.lessons) {
    const questions = questionsForTopic(lesson.id).filter(q => q.collection !== "exam");
    assert.equal(questions.length, 8);
    for (const q of questions.filter(q => q.collection === "short")) {
      const paired = questions.find(n => n.family_uid === q.family_uid && n.collection === "variant")!;
      assert(paired && paired.id !== q.id && paired.prompt_html !== q.prompt_html);
      assert.notDeepEqual(paired.fields.map(f => f.expected), q.fields.map(f => f.expected));
      for (const question of [q, paired]) {
        const answers = Object.fromEntries(question.fields.map(f => [f.key, String(f.expected)]));
        assert(gradeSquare(question, answers).correct, question.id);
        const f = question.fields.find(f => f.type === "equation");
        if (f) {
          const equivalent = f.form === "monic" ? "0=(" + f.expected + ")" : "3*(" + f.expected + ")=0";
          assert(gradeSquare(question, { ...answers, [f.key]: equivalent }).correct, question.id);
        }
      }
    }
  }
});


test("the old teaching edition remains coherent until its replacement is installed", async () => {
  const { publicLearningTopic } = await import("../src/lib/public-learning-topic");
  const { packageFingerprint } = await import("../src/lib/content-packages");
  const old = contentPackage(pack.key, "1.0.2");
  const state = { state: "PUBLISHED", version: old.version, fingerprint: packageFingerprint(old) };
  for (const lesson of old.lessons) {
    const topic = await publicLearningTopic(lesson.id, async () => state);
    assert.equal(topic?.version, old.version);
    const dto = squarePublicLesson(topic!);
    assert.equal(dto.examples.length, 7);
    const sourceLesson = Object.entries(study).find(([id]) => id === lesson.id)![1];
    const firstNew = sourceLesson.sections.flatMap(section => section.blocks).find(block => block.kind === "check");
    assert(firstNew && "id" in firstNew);
    assert.equal(gradeStudyCheck(lesson.id, String(firstNew.id), {}, old.version), undefined);
    assert(studyRevision(lesson.id, old.version));
  }
  for (const lesson of pack.lessons.filter(l => !old.lessons.some(o => o.id === l.id))) {
    assert.equal(await publicLearningTopic(lesson.id, async () => state), undefined);
    assert.equal(studyLayout(lesson.id, old.version), undefined);
  }
});


test("worked-solution help is explicit, rendered on demand and unavailable in the old teaching edition", () => {
  for (const [lessonId, lesson] of Object.entries(study)) {
    const checks = [...lesson.sections.flatMap(section => section.blocks.filter(b => b.kind === "check")), ...lesson.extraPractice] as { id: string }[];
    for (const check of checks) {
      const help = studyCheckSolution(lessonId, check.id, "1.1.0");
      assert(help && !help.includes("katex-error"), check.id);
      assert.equal(studyCheckSolution(lessonId, check.id, "1.0.2"), undefined);
    }
  }
  assert.equal(studyCheckSolution("private-or-unknown", "roots-v3-l01-stop"), undefined);
  assert.equal(studyCheckSolution("fp1_roots_coefficients", "unknown"), undefined);
});

test("Further lesson metadata uses its authored description rather than appending a long generic template", async () => {
  const { chapterMetadata } = await import("../src/lib/public-chapters");
  const chapter = { key: pack.key, courseCode: pack.course.code, courseSlug: pack.course.slug, courseTitle: pack.course.title,
    chapterId: pack.chapter.id, chapterTitle: pack.chapter.title, chapterPath: "/courses/"+pack.course.slug+"/chapters/roots-of-polynomial-equations",
    lessons: [], modified: "2026-12-05T00:00:00.000Z" };
  for (const l of pack.lessons) {
    const source = Object.entries(study).find(([id]) => id === l.id)![1];
    const meta = chapterMetadata(chapter, { id: l.id, title: l.title, objective: l.objective, path: packageTopic(l.id)!.path,
      description: source.description, modified: chapter.modified });
    assert.equal(meta.description, source.description);
    assert(meta.description.length <= 160);
  }
});


test("retired guest checks are isolated for the narrow reset and cannot master new practice", async () => {
  const { currentSquareDeviceEvents, readSquareDevice } = await import("../src/lib/square-device-progress");
  const { squareSnapshot } = await import("../src/lib/square-model");
  const old = contentPackage(pack.key, "1.0.2"), topic = packageTopic(old.lessons[0].id)!;
  const events = old.questions.filter(q => q.lesson === old.lessons[0].key && q.collection !== "exam").map((q,i) => ({
    eventKey: "old-event-"+i, uid:q.id, answers:Object.fromEntries(q.fields.map(f=>[f.key,String(f.expected)])),helpUsed:false,at:1000+i,
    result:{eventKey:"old-event-"+i,uid:q.id,family:q.family_uid,correct:true,helpUsed:false,at:1000+i},
    ...(i===0?{claimedBy:"original-account"}:{})
  }));
  const raw = JSON.stringify({ version: old.version, events });
  const device = readSquareDevice(raw, topic), saved = structuredClone(device);
  assert.equal(device.events.length,8);
  assert.equal(currentSquareDeviceEvents(device,topic).length,0);
  assert.deepEqual(squareSnapshot(currentSquareDeviceEvents(device,topic).map(e=>e.result)).states,{});
  assert.deepEqual(device,saved);
  assert.deepEqual(JSON.parse(raw).events,events);
  const q=pack.questions.find(q=>q.lesson===old.lessons[0].key&&q.collection==="short")!;
  device.events.push({eventKey:"new-event",uid:q.id,answers:Object.fromEntries(q.fields.map(f=>[f.key,String(f.expected)])),helpUsed:false,at:2000,
    result:{eventKey:"new-event",uid:q.id,family:q.family_uid,correct:true,helpUsed:false,at:2000}});
  const pending=currentSquareDeviceEvents(device,topic).filter(event=>!event.claimedBy);
  assert.deepEqual(pending.map(event=>event.uid),[q.id]);
  assert.equal(device.events.length,9);
  assert.equal(device.events[0].claimedBy,"original-account");
});
