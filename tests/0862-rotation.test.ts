import assert from "node:assert/strict";
import test from "node:test";
import pilot from "../content/original/0862/stage-7-rotation-visuals.json";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { gradeSquare, squarePublicLesson, squarePublicQuestion, squareQuestion } from "../src/lib/square-content";

const key = "0862-s7-position-transform";
const lesson = "lower-0862-s7-transformations";
const original = contentPackage(key,"1.1.0");
const edition = contentPackage(key,pilot.version);
const topic = packageTopic(lesson,pilot.version)!;

test("Rotation has a figure for every variant and retains prior IDs, answer fields and marks", async () => {
  const previous = original.questions.filter(q=>q.lesson==="transformations");
  const questions = edition.questions.filter(q=>q.lesson==="transformations");
  assert.equal(previous.length,48);
  assert.equal(questions.length,58);
  for (const before of original.questions) {
    const after = edition.questions.find(q=>q.id===before.id)!;
    assert.ok(after,before.id);
    if (before.lesson!=="transformations") assert.deepEqual(after,before);
    else {
      const {prompt_html,solution_html,hint_html,...data}=before;
      assert.deepEqual({...after,prompt_html,solution_html,hint_html},before);
      assert.equal(data.marks,after.marks);
    }
  }
  const assets = await readPackageAssets(edition);
  const statementFiles = new Set(assets.filter(({asset})=>asset.role==="STATEMENT").map(({asset})=>asset.file_id));
  const solutionFiles = assets.filter(({asset})=>asset.role==="SOLUTION");
  assert.equal(solutionFiles.length,56);
  assert.ok(solutionFiles.every(({asset})=>!statementFiles.has(asset.file_id)));
  assert.deepEqual(squarePublicLesson(topic).questions.slice(0,6).map(q=>q.uid),pilot.starters);
  for (const {id} of questions) {
    const publicQuestion = squarePublicQuestion(topic,id)!;
    const statement = assets.find(({asset})=>asset.role==="STATEMENT" && asset.question_uid===id)!;
    assert.ok(publicQuestion.prompt.includes(statement.asset.file_id),id);
    assert.ok(!JSON.stringify(publicQuestion).includes('"expected"'),id);
    assert.ok(publicQuestion.fields.every(f=>!publicQuestion.rotationGrid || f.type==="pairs"),id);
  }
});

test("All quick keys are exact and the rotation diagnosis identifies common errors", () => {
  for (const q of edition.questions.filter(q=>q.lesson==="transformations" && q.fields.length)) {
    const source = squareQuestion(q.id,lesson,topic.version);
    const correct = Object.fromEntries(q.fields.map(f=>[f.key,String(f.expected)]));
    assert.equal(gradeSquare(source,correct).correct,true,q.id);
    for (const field of q.fields) {
      const wrong=field.type==="choice"?Object.keys(field.options!).find(key=>key!==field.expected)!:"(99,-99)";
      assert.equal(gradeSquare(source,{...correct,[field.key]:wrong}).correct,false,q.id);
    }
  }
  const source = squareQuestion(lesson+"-P05-0",lesson,topic.version);
  assert.match(gradeSquare(source,{answer:"(6,-3)"}).fields.answer.message,/opposite direction/);
  assert.match(gradeSquare(source,{answer:"(-4,3)"}).fields.answer.message,/origin/);
  assert.equal(gradeSquare(source,{answer:"(,1)"}).valid,false);
});
