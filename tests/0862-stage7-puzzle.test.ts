import test from "node:test";
import assert from "node:assert/strict";
import { gradeStudyCheck, studyCheckSolution, studyLayout } from "../src/lib/authored-study";
import { contentPackage } from "../src/lib/content-package-content";
import { changedTimes, counts, puzzleId, puzzlePath, sample, summary, teams, times } from "../src/lib/stage7-puzzle-data";

const version = "1.1.1";
const run = (step:number,part:string,answers:Record<string,string>) =>
  gradeStudyCheck(puzzleId(step),"s7-puzzle-"+part,answers,version)!;
const frequencies = { A0:"2",A1:"3",A2:"0",A3:"1", B0:"1",B1:"4",B2:"1",B3:"0" };

test("Five steps, six classroom and two delayed checks preserve the practice bank",()=>{
  const ids = new Set<string>();
  const bank = contentPackage("0862-s7-statistics",version);
  for (let i=0;i<5;i++) {
    const id = puzzleId(i);
    const {study} = studyLayout(id,version,false)!;
    const section = study.sections.find(s=>s.id==="puzzle-study")!;
    assert.ok(section);
    assert.ok(!studyLayout(id,"1.1.0",false)?.study.sections.some(s=>s.id==="puzzle-study"));
    if (i) assert.equal(section.studyLinks![0].href,puzzlePath(i-1));
    assert.equal(section.studyLinks!.at(-1)!.href,i===4?"#puzzle-week":puzzlePath(i+1));
    const items = bank.questions.filter(q=>q.lesson===id.slice("lower-0862-s7-".length));
    assert.equal(items.length,i===4?48:44);
    if(i===4) {
      assert.deepEqual(section.practiceLinks!.map(l=>items.find(q=>l.href.includes(q.id))?.fields[0].expected),["30","19"]);
      assert.equal(study.sections.at(-1)?.id,"puzzle-week");
    }
    for(const block of study.sections.filter(s=>s.id.startsWith("puzzle-")).flatMap(s=>s.blocks)){
      assert.ok(block.kind==="check");
      assert.equal(studyCheckSolution(id,block.id,version),undefined);
      assert.equal(gradeStudyCheck(id,block.id,"0","1.1.0"),undefined);
      assert.doesNotMatch(JSON.stringify(block),/"expected"|"solution"|katex-error/);
      ids.add(block.id);
    }
  }
  assert.equal(ids.size,8);
});

test("Only one sampling condition changes at a time",()=>{
  for(const team of teams){
    assert.deepEqual(sample(team,6,false),times[team]);
    assert.deepEqual(sample(team,3,false),sample(team,6,false).slice(0,3));
    assert.equal(sample(team,6,true).length,6);
    assert.ok(Math.max(...sample(team,6,true))<Math.max(...times[team]));
  }
  assert.equal(run(0,"plan",{method:"B",record:"A"}).status,"correct");
  assert.equal(run(0,"plan",{method:"A",record:"A"}).status,"retry");
});

test("Inclusive bands include boundaries and empty groups, matching a chart built from the raw times",()=>{
  assert.deepEqual(counts([20,24,25,29,30,34,35,39]),[2,2,2,2]);
  assert.deepEqual(counts(times.A),[2,3,0,1]);
  assert.deepEqual(counts(times.B),[1,4,1,0]);
  for(const [step,part] of [[1,"table"],[2,"chart"]] as const){
    assert.equal(run(step,part,frequencies).status,"correct");
    assert.equal(run(step,part,{...frequencies,A2:""}).status,"format");
    assert.equal(run(step,part,{...frequencies,A2:"1",A3:"0"}).status,"retry");
  }
});

test("The cropped bar lengths have ratio two, while the endpoint difference is five seconds",()=>{
  assert.equal((35-25)/(30-25),2);
  assert.equal(run(3,"scale",{axis:"25",gap:"5",claim:"A"}).status,"retry");
  assert.equal(run(3,"scale",{axis:"0",gap:"5",claim:"A"}).status,"correct");
  assert.equal(run(3,"scale",{axis:"0",gap:"5",claim:"C"}).status,"retry");
});

test("Use the middle pair, distinguish a tie from the median and isolate the outlier",()=>{
  assert.deepEqual(summary(times.A),{ordered:[22,24,25,27,29,35],mean:27,median:26,range:13});
  assert.deepEqual(summary(times.B),{ordered:[24,25,26,28,29,30],mean:27,median:27,range:6});
  assert.deepEqual(summary(changedTimes),{ordered:[22,24,25,27,29,95],mean:37,median:26,range:73});
  const answer = {Amean:"27",Amedian:"26",Arange:"13",Bmean:"27",Bmedian:"27",Brange:"6"};
  assert.equal(run(4,"compare",answer).status,"correct");
  assert.equal(run(4,"compare",{...answer,Amedian:"25"}).status,"retry");
  assert.equal(run(4,"outlier",{Amean:"37",Amedian:"26",Arange:"73"}).status,"correct");
  assert.equal(run(4,"outlier",{Amean:"27",Amedian:"26",Arange:"73"}).status,"retry");
});

test("Delayed checks use an even frequency total and a new result crossing a decision threshold",()=>{
  assert.equal(run(4,"frequency",{players:"8",median:"17"}).status,"correct");
  assert.equal(run(4,"frequency",{players:"8",median:"15"}).status,"retry");
  assert.equal(run(4,"rethink",{rise:"5",median:"22.5"}).status,"correct");
  assert.equal(run(4,"rethink",{rise:"30",median:"45/2"}).status,"retry");
});
