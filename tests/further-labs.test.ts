import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import editions from "../content/original/9231-labs/editions.json";
import study from "../content/original/9231-labs/study.json";
import { gradeStudyCheck, studyCheckSolution, studyLayout } from "../src/lib/authored-study";
import { contentPackage, packageTopic, questionPackageVersion, selectableImportVersion } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { furtherLab, type FurtherLabId } from "../src/lib/further-lab-model";

test("all eighteen laboratories preserve the prior bank and connect each lesson to independent work", () => {
  assert.equal(Object.keys(editions).length, 18);
  let lessons = 0;
  for (const [key, config] of Object.entries(study)) {
    const release = editions[key as keyof typeof editions];
    const before = contentPackage(key, release.previousVersion);
    const current = contentPackage(key, config.version);
    assert.equal(current.version, config.version);
    assert.deepEqual(current.lessons, before.lessons);
    assert.deepEqual(current.questions.slice(0,before.questions.length),before.questions);
    for (const question of before.questions) {
      assert.equal(questionPackageVersion(current,question.id),questionPackageVersion(before,question.id));
    }
    for (const question of current.questions.slice(before.questions.length)) {
      assert.equal(packageTask(current,question).parts[0].kind,"MANUAL");
      assert.equal(questionPackageVersion(current,question.id),current.version);
    }
    for (const lesson of current.lessons) {
      lessons++;
      const oldTopic = packageTopic(lesson.id,before.version)!;
      const currentTopic = packageTopic(lesson.id,current.version)!;
      assert.equal(currentTopic.path,oldTopic.path);
      assert.deepEqual(currentTopic.retiredQuestions,oldTopic.retiredQuestions);
      const sections=studyLayout(lesson.id,current.version,false)!.study.sections;
      if (lesson.id===config.anchor) {
        const section=sections.find(candidate=>candidate.id===config.section.id)!;
        assert(section.blocks.some(block=>block.kind==="furtherLab"));
        assert.match(section.practiceLinks![0].href,/\?exam=further-/);
        assert.doesNotMatch(JSON.stringify(section),/"expected":|"solution":/);
        assert(!studyLayout(lesson.id,before.version,false)!.study.sections.some(candidate=>candidate.id===section.id));
      } else assert(sections.some(section=>section.studyLinks?.some(link=>link.href===config.path)));
    }
  }
  assert.equal(lessons,174);
});

test("challenge keys, invalid inputs and model boundaries are checked for every area", () => {
  let total = 0;
  for (const entry of Object.values(study)) {
    const modelBlock=entry.section.blocks.find(block=>block.kind==="furtherLab")!;
    const model=furtherLab(modelBlock.model as FurtherLabId);
    for (const bounds of ["initial","min","max"] as const) {
      const values=Object.fromEntries(model.controls.map(control=>[control.key,control[bounds]]));
      const result=model.evaluate(values);
      if (result.formula) assert.doesNotThrow(()=>katex.renderToString(result.formula!,{throwOnError:true}));
      assert(result.table.rows.every(row=>row.length===result.table.headers.length));
      assert(result.plot?.traces.every(trace=>trace.points.every(point=>point.every(Number.isFinite)))??true);
    }
    const guided=entry.section.blocks.find(block=>block.kind==="guidedChecks");
    assert(guided?.checks);
    for (const check of guided.checks) {
      total++;
      const expected=Object.fromEntries(check.fields.map(field=>[field.key,String(field.expected)]));
      const [first]=check.fields;
      assert.equal(gradeStudyCheck(entry.anchor,check.id,expected,entry.version)?.status,"correct",check.id);
      assert.notEqual(gradeStudyCheck(entry.anchor,check.id,{...expected,[first.key]:"999"},entry.version)?.status,"correct",check.id);
      delete expected[first.key];
      assert.equal(gradeStudyCheck(entry.anchor,check.id,expected,entry.version)?.status,"format",check.id);
      assert(studyCheckSolution(entry.anchor,check.id,entry.version));
    }
  }
  assert.equal(total,37);
});

test("the constructions grade equivalent equations, independent bases and complete root sets", () => {
  const check=(lesson:string,id:string,answers:Record<string,string>)=>
    gradeStudyCheck(lesson,"further-lab-"+id,answers,"1.2.0")?.status;
  assert.equal(check("fp1_rational_asymptotes","rational-two-branches",
    {points:"0,4;-1,7",vertical:"2x=4",oblique:"2y-2x=2"}),"correct");
  assert.equal(check("fp2_matrices2_diagonal","eigen-repeated",{basis:"1,1;1,-1"}),"correct");
  assert.notEqual(check("fp2_matrices2_diagonal","eigen-repeated",{basis:"1,2;1,2"}),"correct");
  assert.equal(check("fp1_vectors_intersections","vectors-plane",{plane:"1,1,1;1,-1,1;2,0,0"}),"correct");
  assert.equal(check("fp2_complex_roots","complex-argand",{set:"-3i, -3, 3i, 3",roots:"0,-3,0;3,0,-3"}),"correct");
  assert.notEqual(check("fp2_complex_roots","complex-argand",{set:"-3, 3i, 3",roots:"0,-3,0;3,0,-3"}),"correct");
  assert.equal(check("stats_pgf_sums","pgf-convolve",{p0:"2/12",p1:"3/12",p2:"5/12",p3:"2/12",total:"1",mean:"1+7/12"}),"correct");
});

test("administrative curriculum imports can select a known intermediate release", () => {
  assert(selectableImportVersion("0606-quadratics-simultaneous","1.2.0"));
  assert(selectableImportVersion("0862-s7-fractions-ratio","1.2.1"));
  assert(selectableImportVersion("9231-stats-pgf","1.2.0"));
  assert(!selectableImportVersion("9231-stats-pgf","9.9.9"));
  assert(!selectableImportVersion("9231-mechanics-momentum","2.0.0"));
});
