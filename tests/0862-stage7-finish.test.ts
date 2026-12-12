import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {stageSevenLessonNumbers,currentStageSeven} from "../src/lib/stage-seven-navigation";
import {stage7Reviews} from "../src/lib/stage7-review";
import {contentPackage,packageTopic} from "../src/lib/content-package-content";
import {studyLayout,gradeStudyCheck,studyCheckSolution} from "../src/lib/authored-study";
import {squarePublicQuestion,squareHelp,squareQuestion} from "../src/lib/square-content";

const lessons=new Map([...stageSevenLessonNumbers].map(([id,n])=>{
  const topic=packageTopic(id)!;
  const {version}=topic;
  const {study,examples}=studyLayout(id,version,false)!;
  const sections=study.sections;
  const checks=sections.flatMap(s=>s.blocks).filter(b=>b.kind==="check");
  return [n,{id,version,checks,sections,examples,topic}];
}));

// Recompute from givens, including equivalent fractional inputs. Do not read authored keys.
const answers: Record<string,(string|number)[]>={
  digits:[80008/1000,"C"],dive:[-15+3,(-15+3)/4,0],brackets:["A",5**2-2-3**2],
  edges:[Math.sqrt(81),Math.cbrt(512)],festival:[12*3,18/3],packs:["B"],
  roles:["C","A","B"],paint:["B",3*(2+4),4*2],machine:["A",5*(-2)+3,5*(-2+3)],
  units:["C",7/2],ribbon:["B",(67-7)/3,2*20],limit:["B","C"],
  match:["C","B"],circle:["B","C"],field:[100**2,100**2,10**2,6*6-6*2/2],steps:["A",6*2+6],
  towers:[5,3+1+2,2+3],wrap:["B",2*(4*3+2*4+3*2),4*3*2],reasons:[360-290,360-290,"A","B"],
  tank:[200/200,200/2,200*1.5],thaw:["B","615/100"],pour:["C","78/100"],prints:[6/4,12+2],
  beads:[110/5,25/5,15+15*22/5],spin:["A","2/4"],trials:["2/6",10+100,"34/110"],
  tiles:["C",50+3,30-3],scanner:[2,(22-1)/3],six:["B",6,0],axes:["B","A","B"],flat:[4-2,"B","B"],
  trail:[46*25,1500/250],shift:[3+4,3+2,2-3],turn:["A",2-2,2-3],posters:[8/2,3/3],
  votes:["A","C"],kayak:[2+3,2+6,2+9,"B"],
  survey:["B","A","B"],clubs:[3,3,2+2,6-1],lunch:["B",6*5,360*6/20],sprint:[2,6-2],
  library:["A",45/5,100*10/40],shade:["B",30],wait:[(5+5)/2,21-3,7-3],mugs:[4*2+1,1],
};

test("New checks accept independent calculations, reject a wrong entry and withhold keys",()=>{
  const names=new Set<string>(), prompts=new Set<string>();
  for(const {id,version,checks} of lessons.values())for(const c of checks.filter(c=>c.id.startsWith("s7-apply-"))){
    const name=c.id.slice(9);
    assert.ok(!names.has(name));names.add(name);
    const prompt=c.prompt.replace(/<[^>]+>/g,"").replace(/\d+/g,"#");
    assert.ok(!prompts.has(prompt));prompts.add(prompt);
    assert.doesNotMatch(JSON.stringify(c),/"expected"|"solution"|katex-error|[А-Яа-я]/);
    assert.equal(studyCheckSolution(id,c.id,version),undefined);
    assert.equal(gradeStudyCheck(id,c.id,"0","1.0.0"),undefined);
    const values=Object.fromEntries(c.fields.map((field,i)=>[field.key,String(answers[name][i])]));
    assert.equal(gradeStudyCheck(id,c.id,values,version)?.status,"correct",name);
    for(const field of c.fields){
      const wrong=field.options?Object.keys(field.options).find(key=>key!==values[field.key])!:"-999";
      assert.equal(gradeStudyCheck(id,c.id,{...values,[field.key]:wrong},version)?.status,"retry",name);
    }
  }
  assert.equal(names.size,Object.keys(answers).length);
});

test("The evidence register pins all 31 lessons, 63 objectives and eight TWM skills",()=>{
  const doc=readFileSync("docs/arena-year7-evidence.md","utf8");
  const rows=doc.split("\n").filter(line=>/^\| (7[A-Z]|TWM\.)/.test(line)).map(line=>line.split("|").map(s=>s.trim()));
  assert.equal(new Set(rows.map(r=>r[1])).size,71);
  assert.equal(new Set(rows.filter(r=>r[1].startsWith("TWM.")).map(r=>r[1])).size,8);
  assert.equal(new Set(rows.map(r=>r[3])).size,31);
  const codes=new Map<string,string>();
  for(const [,objective,source,n,version,,notes,example,...targets] of rows){
    if(source!=="TWM"){
      if(codes.has(source))assert.equal(codes.get(source),objective);
      codes.set(source,objective);
    }
    const lesson=lessons.get(n)!;
    assert.equal(currentStageSeven(lesson.id,lesson.version),n);
    assert.equal(version,lesson.version);
    assert.ok(lesson.sections.some(s=>s.id===notes));
    assert.ok(lesson.sections.some(s=>s.blocks.some(b=>b.kind==="example"&&b.index===Number(example)-1)));
    assert.ok(lesson.examples[Number(example)-1].question);
    for(const ref of targets.slice(0,3)){
      const [key,anchor]=ref.includes("/")?ref.split("/"):[n,ref];
      const dest=lessons.get(key)!;
      if(anchor.startsWith("P0"))assert.ok(squarePublicQuestion(dest.topic,dest.id+"-"+anchor));
      else assert.ok(dest.checks.some(c=>c.id===anchor)||dest.sections.some(s=>s.id===anchor),ref);
    }
  }
  for(let i=8;i<=70;i++)assert.ok(codes.has("H"+i));
  assert.equal([...lessons.values()].reduce((sum,l)=>sum+l.examples.length,0),205);
  assert.equal([...new Set([...lessons.values()].map(l=>l.topic.packageKey!))].reduce((sum,k)=>sum+contentPackage(k).questions.length,0),1426);
});

test("All 48 review links reach distinct lesson checks including retrieval and day seven",()=>{
  const seen=new Set<string>();
  for(const set of stage7Reviews){
    assert.equal(set.length,6);
    for(const item of set){
      const l=lessons.get(stageSevenLessonNumbers.get(item.lesson)!)!;
      assert.ok(l.checks.some(c=>c.id===item.check));
      assert.equal(new URL(item.href,"http://localhost").hash,"#study-check-"+item.check);
      if(item.slot===3&&item.chapter>1)assert.ok(Number(stageSevenLessonNumbers.get(item.lesson)![0])<item.chapter);
      seen.add(item.lesson+"/"+item.check);
    }
  }
  assert.equal(seen.size,48);
});

test("Singular nouns in six reasoning tasks and solutions are corrected only in display",()=>{
  const {id,topic}=lessons.get("9.1")!;
  const bank=contentPackage(topic.packageKey!);
  for(const key of ["P03-0","P06-1","E06-0","E06-1","E06-2","E06-3"]){
    const uid=id+"-"+key;
    const q=bank.questions.find(q=>q.id===uid)!;
    assert.match(q.solution_html,/the 1 singles/);
    assert.doesNotMatch(squarePublicQuestion(topic,uid)!.prompt,/\b1 (books|single cones|single counters)/);
    assert.doesNotMatch(squareHelp(squareQuestion(uid,topic.key,topic.version),"solution"),/the 1 singles/);
  }
});
