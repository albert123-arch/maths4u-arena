import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { parseDocument, DomUtils } from "htmlparser2";
import papers from "../content/original/0580/mensuration-stage12g-assessments.json";
import study from "../content/original/0580/mensuration-stage12g-study.json";
import { studyLayout, studyPaperSolutions } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, contentPackageVersions, packageQuestions, packageTopic, questionPackageVersion } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { coreSectorAngles, mensurationControls, mensurationModels, type MensurationModel } from "../src/lib/igcse-mensuration-model";
import { gradeSquare, squareHelp, squarePublicLesson, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";

const previous = contentPackage("0580-mensuration","1.2.0");
const original = contentPackage(previous.key,"1.3.0");
const current = contentPackage(previous.key,"1.3.1");
const prefix = "M4U-0580-PKG34-";
const topic = (key: string) => packageTopic("igcse-0580-mensuration-"+key,current.version)!;
const item = (key: string, suffix: string) => packageQuestions(topic(key).key,current.version)!.find(q=>q.id===prefix+suffix)!;

test("Mensuration keeps immutable versions and separates written marks from final checks",async()=>{
  assert.deepEqual(contentPackageVersions(current.key).map(p=>p.version),["1.3.1","1.3.0","1.2.0"]);
  assert.deepEqual(current.lessons,previous.lessons);
  assert.deepEqual(current.questions.slice(0,394),previous.questions);
  assert.equal(questionPackageVersion(current,previous.questions[0].id),"1.2.0");
  assert.equal((await readPackageAssets(current)).length,178);
  const added = current.questions.slice(394);
  assert.equal(added.length,284);
  assert.equal(added.filter(q=>q.collection==="short").length,156);
  for(const row of added) {
    const t = topic(row.lesson), q = packageQuestions(t.key,current.version)!.find(q=>q.id===row.id)!;
    const task = packageTask(current,row);
    assert.equal(task.parts.reduce((n,p)=>n+p.maxPoints,0),row.marks);
    assert.doesNotMatch(JSON.stringify([squarePublicQuestion(t,q.id),squareHelp(q,"solution")]),/katex-error/);
    if (row.collection==="exam") {
      assert.deepEqual(task.parts.map(p=>p.kind),["MANUAL"]);
      assert.equal(gradeSquare(q,{}).correct,false);
    } else {
      const answers = Object.fromEntries(row.fields.map(f=>[f.key,String(f.expected)]));
      assert.ok(gradeSquare(q,answers).correct,row.id);
      assert.match(row.solution_html,/Suggested marks for written working/);
    }
  }
});

test("the open-cylinder aperture sits behind its radius in all revised practice and teacher figures",async()=>{
  const patched = current.questions.filter((q,i)=>q.prompt_html!==original.questions[i].prompt_html);
  assert.deepEqual(patched.map(q=>q.id),[5,6,7,8].map(n=>prefix+"09-Q00"+n));
  const assets = await readPackageAssets(current);
  function radiusAboveAperture(svg:string) {
    assert.match(svg,/<ellipse\b[^>]* fill="white"[^>]*\/>[\s\S]+<text\b[^>]*>r = /);
  }
  for(const q of patched) {
    const old = original.questions.find(item=>item.id===q.id)!;
    assert.deepEqual({...q,prompt_html:old.prompt_html},old);
    assert.equal(questionPackageVersion(current,q.id),current.version);
    radiusAboveAperture(assets.find(entry=>entry.asset.question_uid===q.id)!.data.toString());
  }
  for(const paper of papers) {
    const question = paper.questions.find(q=>q.id.match(/-09-[AB]001$/))!;
    radiusAboveAperture(Buffer.from(question.statementGraphic!.svgBase64,"base64").toString());
  }
});

test("production final checks distinguish units, equivalent pi, fractions and rounded values",()=>{
  function verify(key:string, suffix:string, accepts:string[], rejects:string[]) {
    const question = item(key,suffix);
    for(const answer1 of accepts) assert.ok(gradeSquare(question,{answer1}).correct,answer1);
    for(const answer1 of rejects) assert.equal(gradeSquare(question,{answer1}).correct,false,answer1);
  }
  verify("units","02-Q001",["14,000 cm^2","14000","28000/2 cm²","1.4e4 cm2"],["1.4 m²","14000 cm","14000 cm³","0/0","1400000%"]);
  verify("circles","07-Q001",["π/3","pi*(1/3) cm","2π/6 cm"],["0.333","1.0472 cm","π/3 cm²","π/0","1/(3*pi)"]);
  verify("circles","07-Q009",["10.1","10.1 cm","1.01e1 cm"],["10.0943951024","10.2","10.1 cm²","101/10 cm"]);
  const compound = item("prisms","08-Q021");
  assert.equal(compound.collection,"exam");
});

test("paper views preserve the shared sector work without returning Extended or held-out material",()=>{
  const bank = new Map(current.questions.map(q=>[q.id,q.id]));
  const fallback: Record<string,string> = { sectors:"circles", frustum:"solids" };
  const models = new Set<string>();
  let examples = 0;
  for(const lesson of current.lessons) {
    const t = topic(lesson.key), prior = studyLayout(lesson.id,previous.version)!, layout = studyLayout(lesson.id,current.version)!;
    assert.deepEqual(layout.study.sections.slice(0,prior.study.sections.length).map(s=>s.id),prior.study.sections.map(s=>s.id));
    examples += layout.examples.length-prior.examples.length;
    for(const slide of classroomLessonSlides(t.summary,layout,undefined,t.path)) {
      if (slide.kind==="explorer" && slide.block.kind==="igcseMensurationLab") models.add(slide.block.model);
    }
    assert.equal(paperPracticePath(t,1),fallback[lesson.key] ? topic(fallback[lesson.key]).path : t.path);
    for(const paper of [1,2,3,4]) {
      const view = squarePublicLesson(t,bank,{paper});
      assert.equal(view.questions.filter(q=>q.uid.startsWith(prefix)).length,
        current.questions.filter(q=>q.id.startsWith(prefix)&&q.lesson===lesson.key&&q.paper_numbers?.includes(paper)).length);
      assert.doesNotMatch(JSON.stringify(view),/M4U-0580-PKG34-\d{2}-[AB]\d{3}/);
    }
    assert.ok(papers.every(p=>studyPaperSolutions(lesson.id,p.id,current.version)===undefined));
  }
  assert.equal(examples,26);
  assert.equal(models.size,13);
  assert.deepEqual(papers.map(p=>[p.questions.length,p.marks,p.coreMarks]),[[14,35,28],[14,35,28]]);
});

test("C5.4 and E5.4 retain a surface and volume task for each solid on the selected paper",()=>{
  const bank = new Map(current.questions.map(q=>[q.id,q.id]));
  // Pin both entry points independently of the package data being checked.
  // Each row gives the solid, measure, topic and the Core and Extended links.
  const pairs = [
    ["Cuboid", "Surface area", "prism-surface", ["09-Q001", 1, "item"], ["09-Q022", 2, "exam"]],
    ["Cuboid", "Volume", "prisms", ["08-Q013", 1, "exam"], ["08-Q014", 2, "exam"]],
    ["Prism", "Surface area", "prism-surface", ["09-Q017", 1, "exam"], ["09-Q018", 2, "exam"]],
    ["Prism", "Volume", "prisms", ["08-Q001", 1, "item"], ["08-Q017", 2, "exam"]],
    ["Cylinder", "Surface area", "prism-surface", ["09-Q005", 1, "item"], ["09-Q021", 2, "exam"]],
    ["Cylinder", "Volume", "prisms", ["08-Q005", 1, "item"], ["08-Q021", 4, "exam"]],
    ["Sphere", "Surface area", "spheres", ["igcse-0580-mensuration-spheres-P2-0", 1, "item"], ["11-Q014", 2, "exam"]],
    ["Sphere", "Volume", "spheres", ["11-Q001", 1, "item"], ["11-Q017", 2, "exam"]],
    ["Pyramid", "Surface area", "cones", ["10-Q013", 1, "exam"], ["10-Q014", 2, "exam"]],
    ["Pyramid", "Volume", "cones", ["10-Q009", 1, "item"], ["10-Q010", 2, "item"]],
    ["Cone", "Surface area", "cones", ["10-Q005", 1, "item"], ["10-Q006", 2, "item"]],
    ["Cone", "Volume", "cones", ["10-Q001", 1, "item"], ["10-Q018", 2, "exam"]],
  ] as const;
  const checked = new Set<string>();
  for (const [solid,measure,key,core,extended] of pairs) {
    const t = topic(key);
    for (const [suffix,paper,mode] of [core,extended]) {
      const id = suffix.startsWith("igcse-") ? suffix : prefix+suffix;
      const q = current.questions.find(row=>row.id===id);
      const label = [solid,measure,id].join(" ");
      assert.ok(q,label);
      assert.equal(q.lesson,key,label);
      const written = mode==="exam";
      const view = squarePublicLesson(t,bank,written ? {paper,exam:id} : {paper,item:id});
      assert.equal(written ? view.initialExamUid : view.initialUid,id,label);
      assert.equal(view.questions.find(row=>row.uid===id)?.manual,written,label);
      assert.ok(q.solution_html.trim(),label);
      checked.add(id);
    }
  }
  assert.equal(checked.size,24);
  assert.equal(squarePublicQuestion(topic("prisms"),prefix+"08-Q021",2),undefined);
});

test("all native model control endpoints produce finite diagrams and results",()=>{
  // Lower Secondary shares the model registry. Exercise every model, but
  // keep the 0580 baseline tied to the models used by this chapter.
  const chapterModels = new Set<string>(current.lessons.map(lesson => lesson.key));
  let chapterStates = 0;
  for(const id of Object.keys(mensurationModels) as MensurationModel[]) {
    for(const core of id==="sectors" ? [false,true] : [false]) {
      const controls = mensurationControls(id,core);
      function check(index: number, values: Record<string,number>) {
        const c = controls[index];
        if (c) {
          const options = "options" in c ? c.options.map(o=>o[0]) : [...new Set([c.min,c.initial,c.max])];
          for(const option of options) check(index+1,{...values,[c.key]:option});
          return;
        }
        const figure = mensurationModels[id].evaluate(values);
        assert.ok(figure.shapes.length && figure.results.every(r=>Number.isFinite(r.amount)),id);
        assert.doesNotMatch(JSON.stringify(figure),/NaN|Infinity|undefined/);
        if (chapterModels.has(id)) chapterStates++;
      }
      check(0,{});
    }
  }
  assert.equal(chapterStates,369);
  assert.ok(coreSectorAngles.every(angle=>360%angle===0));
  const results = (id:MensurationModel,values:Record<string,number>)=>mensurationModels[id].evaluate(values).results.map(r=>r.amount);
  assert.deepEqual(results("units",{factor:100,power:2}),[100,10000]);
  assert.deepEqual(results("units",{factor:100,power:3}),[100,1000000]);
  assert.deepEqual(results("notch",{W:16,H:12,w:5,h:4,mode:0}),[172,56]);
  assert.deepEqual(results("notch",{W:16,H:12,w:5,h:4,mode:1}),[172,64]);
  assert.deepEqual(results("prism-surface",{r:4,h:10,ends:1}),[80,16,96]);
  assert.deepEqual(results("spheres",{r:4,mode:2}).slice(1),[32,48]);
  assert.equal(results("solids",{r:4,h:8,mode:1})[2],32);
  assert.deepEqual(results("frustum",{R:12,r:6,h:8}).slice(0,3),[16,8,10]);
});

test("all new KaTeX source and marking guidance render in strict mode",()=>{
  let count = 0;
  function validate(input: unknown) {
    if (typeof input==="string") {
      const entries = DomUtils.textContent(parseDocument(input));
      for(const math of entries.matchAll(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g)) {
        assert.doesNotThrow(()=>katex.renderToString(math[1] ?? math[2],{throwOnError:true,strict:"error"}),math[0]);
        count++;
      }
    } else if (input && typeof input==="object") {
      for(const part of Object.values(input)) validate(part);
    }
  }
  validate([current.questions.slice(394),study,papers]);
  assert.ok(count>700);
});
