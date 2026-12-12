import assert from "node:assert/strict";
import test from "node:test";
import { contentPackage, contentPackageVersions, packageTeaching, packageTopic, publicChapterPath } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { renderContent } from "../src/lib/content";
import { checkExact } from "../src/lib/exact-answer";
import { igcseNumberInput } from "../src/lib/igcse-number-input";
import { gradeSquare, squareMarkingRows, squareQuestion } from "../src/lib/square-content";
import { answerFormat } from "../src/lib/square-presentation";
import { automaticPoints } from "../src/lib/works";
import { checkMassInUnit, checkMassRatio, completeRatioSets, massInUnit, ratioPrediction, ratioSharingFigure, splitWholeItems, twoPartRatio } from "../src/lib/ratio-proportion-model";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { ratioReviewSuggestion, ratioStudyTrail, ratioWholeCheck, ratioWholeRetry, ratioMixedLink } from "../src/lib/stage7-ratio-review";
import { compareProportionRows } from "../src/lib/igcse-algebra-proportion-model";

test("0862 stages use separate school routes and can import twelve practice pairs per lesson", () => {
  for (const stage of [7, 8, 9]) {
    const pack = contentPackage(`0862-s${stage}-mathematical-thinking`);
    assert.equal(publicChapterPath(pack), `/courses/maths4u-0862-stage-${stage}/chapters/mathematical-thinking`);
    const lesson = pack.lessons[0];
    const teaching = packageTeaching(packageTopic(lesson.id)!);
    assert.equal(teaching?.navigation.directionPath, "/learn/school");
    assert.equal(teaching?.navigation.directionTitle, "School Mathematics");
    const practice = pack.questions.filter(q => q.collection === "short");
    assert.equal(practice.length, 12);
    for (const q of practice) {
      assert(pack.questions.some(fresh => fresh.collection === "variant" && fresh.family_uid === q.family_uid && fresh.prompt_html !== q.prompt_html));
      assert.equal(packageTask(pack, q).syllabus, "0862");
    }
  }
});

test("authorised 0862 diagrams survive the content renderer", () => {
  const allowed = "/assets/study/0862/stage-7/signed-moves.svg";
  const other = "/assets/study/0862/stage-6/signed-moves.svg";
  assert(renderContent(`<img src="${allowed}" alt="Number line">`, true).includes(allowed));
  assert(!renderContent(`<img src="${other}" alt="Number line">`, true).includes(other));
});

test("0862 practice accepts an equivalent mixed number", () => {
  const pack = contentPackage("0862-s9-mathematical-thinking");
  const question = pack.questions.find(q => q.collection === "short" && q.title === "Combining two groups fairly" &&
    q.fields[0]?.type === "number" && /^\d+\/\d+$/.test(String(q.fields[0]?.expected)))!;
  const [numerator, denominator] = String(question.fields[0].expected).split("/").map(Number);
  const mixed = `${Math.floor(numerator / denominator)} ${numerator % denominator}/${denominator}`;
  const task = squareQuestion(question.id, pack.lessons[0].id);
  assert(gradeSquare(task, { answer: mixed }).correct);
  assert(!gradeSquare(task, { answer: `${Math.floor(numerator / denominator) + 1} ${numerator % denominator}/${denominator}` }).correct);
  const native = packageTask(pack, question).parts[0];
  const saved = { ...native, acceptedAnswers: native.acceptedAnswers.map(value => ({ value })) } as unknown as Parameters<typeof automaticPoints>[0];
  assert.equal(automaticPoints(saved, { value: mixed }, question.id), native.maxPoints);
});

test("classroom ratio fields give colon guidance and preserve part order", () => {
  const field = { key: "ratio", label: "Blue to white ratio", type: "ratio", expected: "2;3" };
  assert.equal(answerFormat(field).placeholder, "2:3");
  assert(checkExact(field, igcseNumberInput(field, "2 : 3")));
  assert(!checkExact(field, igcseNumberInput(field, "3 : 2")));
});

test("the two-part lab preserves order and rejects indivisible totals", () => {
  assert.deepEqual(splitWholeItems(35, 2, 3), { perPart: 7, first: 14, second: 21, firstFraction: "2/5" });
  assert.deepEqual(splitWholeItems(35, 3, 2), { perPart: 7, first: 21, second: 14, firstFraction: "3/5" });
  for (const total of [-5, 0, 31, 35.5]) assert.equal(splitWholeItems(total, 2, 3), undefined);
});

test("the ratio pilot preserves the old bank and puts the lab only in the new lesson and deck", () => {
  const key = "0862-s7-fractions-ratio", lessonId = "lower-0862-s7-ratio-proportion";
  const old = contentPackage(key, "1.0.0"), current = contentPackage(key, "1.1.0");
  assert.deepEqual(current.lessons, old.lessons);
  assert.deepEqual(current.questions.slice(0, old.questions.length), old.questions);
  assert.equal(current.questions.length - old.questions.length, 11);
  assert(!studyLayout(lessonId, old.version)?.study.sections.some(s => s.blocks.some(b => b.kind === "twoPartRatioLab")));
  const layout = studyLayout(lessonId, current.version, false)!;
  const share = layout.study.sections.find(s => s.id === "share")!;
  assert.equal(share.practiceLinks?.length, 6);
  assert.equal(share.blocks.filter(b => b.kind === "twoPartRatioLab").length, 1);
  assert(classroomLessonSlides("Ratio", layout, undefined, "#practice")
    .some(slide => slide.kind === "explorer" && slide.block.kind === "twoPartRatioLab"));
  assert.match(studyRevision(lessonId, current.version)!.body, /ratio-garden-strip\.svg/);
  for (const [suffix, correct, unsimplified] of [["0", "3 : 2", "12:8"], ["1", "2 : 3", "14:21"]]) {
    const question = squareQuestion(lessonId + "-wall-" + suffix, lessonId, current.version);
    assert(gradeSquare(question, { answer: correct }).correct);
    assert(!gradeSquare(question, { answer: unsimplified }).correct);
  }
});

test("whole pack capacity is the largest count that fits both stocks", () => {
  assert.deepEqual(completeRatioSets([1, 8], twoPartRatio), { capacities: [0, 2], sets: 0, leftovers: [1, 8] });
  assert.deepEqual(completeRatioSets([0, 0], twoPartRatio), { capacities: [0, 0], sets: 0, leftovers: [0, 0] });
  assert.deepEqual(completeRatioSets([9, 8], twoPartRatio), { capacities: [4, 2], sets: 2, leftovers: [5, 2] });
  assert.deepEqual(completeRatioSets([6, 9], twoPartRatio), { capacities: [3, 3], sets: 3, leftovers: [0, 0] });
  assert.equal(completeRatioSets([8, 3], [0, 3]), undefined);
  assert.equal(completeRatioSets([2.5, 3], twoPartRatio), undefined);
  for (let blue = 0; blue <= 12; blue++) {
    for (let gold = 0; gold <= 12; gold++) {
      const { sets, leftovers: [blueLeft, goldLeft] } = completeRatioSets([blue, gold], twoPartRatio)!;
      assert(blueLeft >= 0 && goldLeft >= 0);
      assert(blueLeft < twoPartRatio[0] || goldLeft < twoPartRatio[1]);
      assert.equal(blueLeft + sets * twoPartRatio[0], blue);
      assert.equal(goldLeft + sets * twoPartRatio[1], gold);
    }
  }
  for (const stock of [[4, 6], [5, 10], [10, 8]] as const) {
    assert.equal(completeRatioSets(stock, twoPartRatio)?.sets, 2);
  }
});

function assertOrderGame(current: ReturnType<typeof contentPackage>) {
  const id = "lower-0862-s7-ratio-proportion";
  const transfer = current.questions.find(question => question.id === id + "-radio-show-0");
  assert(transfer);
  const partRows = packageTask(current, transfer).parts;
  assert.deepEqual(partRows.map(part => [part.kind, part.maxPoints]), [["MANUAL", 4]]);
  const rubric = squareMarkingRows(squareQuestion(transfer.id, id, current.version));
  assert.deepEqual(rubric.map(row => [row.part, row.marks]), [["a", 1], ["a", 1], ["b", 1], ["b", 1]]);
  const layout = studyLayout(id, current.version, false)!;
  const share = layout.study.sections.find(section => section.id === "share")!;
  const explorer = share.blocks.find(block => block.kind === "twoPartRatioLab");
  assert(explorer?.orderGame);
  assert.equal(explorer.orderGame.transferHref, "/courses/maths4u-0862-stage-7/topics/" + id + "?item=" + transfer.id + "#practice");
  assert(classroomLessonSlides("Ratio", layout, undefined, "#practice")
    .some(slide => slide.kind === "explorer" && slide.block.kind === "twoPartRatioLab" && slide.block.orderGame));
  return share;
}

test("the optional order game added one written task without changing the pilot bank or revision sheet", () => {
  const id = "lower-0862-s7-ratio-proportion", key = "0862-s7-fractions-ratio";
  const current = contentPackage(key, "1.2.0"), pilot = contentPackage(key, "1.1.0"), base = contentPackage(key, "1.0.0");
  assert.deepEqual([current.version, pilot.version, base.version], ["1.2.0", "1.1.0", "1.0.0"]);
  assert.deepEqual(current.lessons, pilot.lessons);
  assert.deepEqual(current.questions.slice(0, -1), pilot.questions);
  assert.equal(current.questions.length, pilot.questions.length + 1);
  const transfer = current.questions.at(-1)!;
  assert.equal(transfer.id, id + "-radio-show-0");
  assert(!pilot.questions.some(q => q.prompt_html === transfer.prompt_html));
  const share = assertOrderGame(current);
  const oldShare = studyLayout(id, pilot.version, false)!.study.sections.find(section => section.id === "share")!;
  assert.deepEqual(share.blocks.map(block => block.kind === "twoPartRatioLab" ? { kind: block.kind, id: block.id } : block), oldShare.blocks);
  assert.deepEqual(share.studyLinks, oldShare.studyLinks);
  assert.deepEqual(studyRevision(id, current.version), studyRevision(id, pilot.version));
});

test("the active order game still leads to the four-mark written task", () => {
  assertOrderGame(contentPackage("0862-s7-fractions-ratio"));
});

test("the seven Stage 7 review links survive compatible bank revisions and start with the pilot", () => {
  let links = 0;
  for (const [id, trail] of Object.entries(ratioStudyTrail)) {
    const topic = packageTopic(id)!;
    const versions = contentPackageVersions(topic.packageKey!).map(pack => pack.version);
    assert(versions.includes(trail.version));
    assert(versions.includes(topic.version));
    for (const version of versions) {
      const section = studyLayout(id, version)!.study.sections.find(section => section.id === trail.section);
      assert(section, id + " " + version);
      const beforePilot = version === "1.0.0" && trail.version === "1.1.0";
      assert.deepEqual(section.studyLinks, beforePilot ? undefined : trail.links, id + " " + version);
    }
    links += trail.links.length;
    for (const link of trail.links) {
      if (!link.href.startsWith("/")) {
        assert.equal(link.href, "#review");
        assert.equal(id, "lower-0862-s7-ratio-proportion");
        continue;
      }
      const [target, anchor] = link.href.split("#");
      const uid = target.split("/").at(-1)!.split("?")[0], version = packageTopic(uid)!.version;
      if (anchor?.startsWith("study-check-")) {
        const checkId = anchor.slice("study-check-".length);
        assert(studyLayout(uid, version)?.study.sections.some(s => s.blocks.some(b => b.kind === "check" && b.id === checkId)));
      } else if (anchor === "practice") {
        assert.equal(link.href, ratioMixedLink.href);
        assert.equal(squareQuestion(uid + "-camera-0", uid, version).fields.length, 0);
      } else {
        assert(studyLayout(uid, version)?.study.sections.some(s => s.id === anchor));
      }
    }
  }
  assert.equal(links, 7);
});

test("the ratio pilot and active lesson grade two distinct fraction questions", () => {
  const id = "lower-0862-s7-ratio-proportion";
  for (const version of ["1.1.0", packageTopic(id)!.version]) {
    assert.equal(gradeStudyCheck(id, ratioWholeCheck, "6/16", version)?.status, "correct");
    assert.match(gradeStudyCheck(id, ratioWholeCheck, "0.6", version)?.feedback ?? "", /3 kites \+ 5 stars = 8 stickers/);
    assert.equal(gradeStudyCheck(id, ratioWholeRetry, "4/9", version)?.status, "correct");
    assert.equal(gradeStudyCheck(id, ratioWholeRetry, "3/8", version)?.status, "retry");
    assert.equal(squareQuestion(id + "-camera-0", id, version).fields.length, 0);
  }
  assert.equal(gradeStudyCheck(id, ratioWholeCheck, "3/8", "1.0.0"), undefined);
  assert.match(ratioMixedLink.href, new RegExp("\\?item=" + id + "-camera-0#practice$"));
});

test("ratio review offers a fresh check after help and dates only the latest independent success", () => {
  const original = { id: ratioWholeCheck, eventKey: "first", checkedAt: 100, helpUsed: false, correct: false };
  const fresh = { id: ratioWholeRetry, eventKey: "second", checkedAt: 200, helpUsed: false, correct: true };
  assert.equal(ratioReviewSuggestion({}), undefined);
  assert.deepEqual(ratioReviewSuggestion({ [original.id]: original }), { reviewAt: null });
  assert.deepEqual(ratioReviewSuggestion({ [original.id]: {...original, correct: true, helpUsed: true} }), { reviewAt: null });
  assert.deepEqual(ratioReviewSuggestion({ [original.id]: original, [fresh.id]: fresh }), { reviewAt: 200 + 604_800_000 });
  assert.deepEqual(ratioReviewSuggestion({ [original.id]: {...original, checkedAt: 300}, [fresh.id]: fresh }), { reviewAt: null });
});

test("Stage 8 mass predictions accept equivalent values in grams or kilograms", () => {
  for (const ratio of ["2:3", "300:450", ".3 : .45", "3/10 to 9/20"]) assert(checkMassRatio(ratio, 300, 450), ratio);
  for (const ratio of ["0.3:450", "3:2", "0:0", "-2:-3", "2%:3%"]) assert(!checkMassRatio(ratio, 300, 450), ratio);
  const figure = ratioSharingFigure([2, 3, 5], 150);
  assert.deepEqual(figure.shares, [300, 450, 750]);
  assert.deepEqual(figure.shares.map(grams => massInUnit(grams, "kg")), ["0.3", "0.45", "0.75"]);
  assert(checkMassInUnit("300", 300, "g"));
  assert(checkMassInUnit("3/10", 300, "kg"));
  assert(checkMassInUnit("0.450", 450, "kg"));
  assert(!checkMassInUnit("300", 300, "kg"));
  assert(!checkMassInUnit("30%", 300, "kg"));
  assert.deepEqual(ratioPrediction("share", { a: 2, b: 3, c: 5, k: 150 }, []).figure, figure);
});

test("Stage 8 preserves the previous package and adds the lab at the canonical lesson", () => {
  const key = "0862-s8-fractions-ratio", id = "lower-0862-s8-ratio-proportion";
  const old = contentPackage(key, "1.0.0"), current = contentPackage(key, "1.1.0");
  assert.deepEqual(current.lessons, old.lessons);
  assert.deepEqual(current.questions.slice(0, old.questions.length), old.questions);
  const additions = current.questions.slice(old.questions.length);
  assert.equal(additions.length, 8);
  assert(additions.every(question => question.lesson === "ratio-proportion" && question.fields.length === 0));
  for (const family of ["mixes", "conversion", "design", "tiles"]) {
    assert.equal(additions.filter(question => question.family_uid === id + "-" + family).length, 2);
  }
  assert(!studyLayout(id, old.version)?.study.sections.some(section => section.blocks.some(block => block.kind === "massRatioLab")));
  const layout = studyLayout(id, current.version, false)!;
  assert.equal(layout.study.sections.find(section => section.id === "proportion")?.practiceLinks?.length, 4);
  assert.equal(gradeStudyCheck(id, "ratio-two-part-recap", "12", current.version)?.status, "correct");
  assert(classroomLessonSlides("Ratios", layout, undefined, "#practice")
    .some(slide => slide.kind === "explorer" && slide.block.kind === "massRatioLab"));
  assert.match(studyRevision(id, current.version)!.body, /<td>300<\/td>.*<td>450<\/td>.*<td>750<\/td>/);
  assert.equal(packageTopic(id)?.path, "/courses/maths4u-0862-stage-8/topics/" + id);
});

test("the Stage 9 table lab uses exact outputs, quotients and products", () => {
  const rows = [2, 4, 8].map(compareProportionRows);
  assert.deepEqual(rows.map(row => row.direct), [
    { y: "6", quotient: "3", product: "12" },
    { y: "12", quotient: "3", product: "48" },
    { y: "24", quotient: "3", product: "192" },
  ]);
  assert.deepEqual(rows.map(row => row.inverse), [
    { y: "12", quotient: "6", product: "24" },
    { y: "6", quotient: "\\frac{3}{2}", product: "24" },
    { y: "3", quotient: "\\frac{3}{8}", product: "24" },
  ]);
  assert.deepEqual(compareProportionRows(5).inverse, { y: "\\frac{24}{5}", quotient: "\\frac{24}{25}", product: "24" });
});

test("Stage 9 preserves the old ratio package and connects the new table lab, paper practice and Checkpoint review", () => {
  const key = "0862-s9-fractions-ratio-proportion", id = "lower-0862-s9-ratio-models";
  const previous = contentPackage(key, "1.0.0"), current = contentPackage(key, "1.1.0");
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.slice(0, previous.questions.length), previous.questions);
  const added = current.questions.slice(previous.questions.length);
  assert.equal(added.length, 8);
  assert(added.every(q => q.lesson === "ratio-models" && q.fields.length === 0));
  for (const family of ["choose-model", "pump-table", "criticise", "paint-transfer"]) {
    assert.equal(added.filter(q => q.family_uid === id + "-" + family).length, 2);
  }
  const oldLayout = studyLayout(id, previous.version)!;
  assert(!oldLayout.study.sections.some(section => section.blocks.some(block => block.kind === "proportionTableLab")));
  const layout = studyLayout(id, current.version, false)!;
  const inverse = layout.study.sections.find(section => section.id === "inverse")!;
  assert.equal(inverse.practiceLinks?.length, 4);
  assert(classroomLessonSlides("Proportion", layout, undefined, "#practice")
    .some(slide => slide.kind === "explorer" && slide.block.kind === "proportionTableLab"));
  const checkpoint = "lower-0862-s9-checkpoint-calculator";
  assert(inverse.studyLinks?.some(link => link.href.endsWith(checkpoint+"#study-check-s3-try-1")));
  assert.equal(gradeStudyCheck(checkpoint, "s3-try-1", "0.6", packageTopic(checkpoint)?.version)?.status, "correct");
  assert.match(studyRevision(id, current.version)!.body, /<td>12, 6, 3<\/td>/);
});
