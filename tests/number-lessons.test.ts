import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { publicPilot } from "../src/lib/lesson-pilots";
import { numberPilots, type NumberTopic } from "../src/lib/number-lesson-index";
import { checkPilotStep } from "../src/lib/lesson-pilot-check";
import { pack, positions, primePowers, stackFaces, starts, tree } from "../src/lib/number-experiments";
import { project, projectedFaces } from "../src/lib/measurement-geometry";
import { primeFactors, sharedFactors } from "../src/lib/number-types-model";
import { numberLessons, numberSupport } from "../src/lib/number-lessons";

const checks:Record<NumberTopic,[string[],string[]]> = {
  classify:[["-4","three billion, six million and fifty-two","6,000,000","8 072 000 009","3/8","2,5"],["4","three billion six thousand and fifty two","6","872000009","375/1000","2,3,5"]],
  factors:[["6","9","81,1,3,27,9","102,68,85","1","97"],["7","8","1,3,9,81","68,85,102,119","2","91,97"]],
  "prime-products":[["11","2","11×3²×2²","3","2*3^2*5^2","3"],["12","3","4*9*11","27","450","300"]],
  "hcf-lcm":[["5","26","8","112","57","50"],["3","13","26","448","3","30"]],
  "powers-and-reciprocals":[["49","12","-7","−9/14","4","2"],["343","13","7","9/14","-4","1"]],
};

for (const pilot of numberPilots) {
  const topic=pilot.topic;
  test(topic+" · sequence, formulae, hint boundaries and ungraded checks",()=>{
    assert.equal(publicPilot(pilot.id),pilot);
    const lesson=numberLessons[topic];
    assert.equal(pilot.steps.at(-1)?.[3],60);
    pilot.steps.forEach((step,i)=>{
      assert.equal(step[2],i===0?0:pilot.steps[i-1][3]);
      assert.ok(step[3]>step[2]);
    });
    for (const [,tex] of lesson.working) katex.renderToString(tex,{throwOnError:true,strict:"error"});
    assert.equal(new Set(lesson.hints).size,3);
    assert.deepEqual(pilot.objectives,["C1.1","E1.1"]);
    const help=(step:string,level=1)=>numberSupport(pilot.id,"1.2.0",step,level);
    assert.deepEqual([1,2,3].map(n=>help("apply",n)?.text),lesson.hints);
    assert.equal(help("apply",3)?.kind,"analogy");
    assert.equal(help("test")?.text,lesson.fact);
    for (const step of ["practice","grade","solution","assignment","exam","__proto__"]) assert.equal(help(step),undefined);
    for (const n of [0,0.5,4,NaN]) assert.equal(help("apply",n),undefined);
    assert.equal(numberSupport(pilot.id,"1.1.0","apply"),undefined);
    assert.equal(numberSupport("igcse-0580-number-sets","1.2.0","apply"),undefined);
    assert.doesNotMatch(JSON.stringify(lesson),/ig0580|assignment|textbook|api\/|TaskVersion|mark scheme|[а-я]/i);
    const [valid,wrong]=checks[topic];
    katex.renderToString(lesson.transfer[1],{throwOnError:true,strict:"error"});
    const keys=["recall","first","second","apply","exit","transfer"];
    assert.deepEqual(Object.keys(lesson.prompts),keys);
    keys.forEach((key,i)=>{
      assert.equal(checkPilotStep(pilot.id,key,valid[i])?.correct,true,key+" "+valid[i]);
      for (const answer of [wrong[i],"","not a value"]) {
        const result=checkPilotStep(pilot.id,key,answer);
        assert.equal(result?.correct,false,key+" "+answer);
        assert.ok(result!.feedback.length>20);
      }
    });
    for (const key of ["__proto__","constructor","toString","grade"]) assert.equal(checkPilotStep(pilot.id,key,"1"),undefined);
  });
}

test("exact values, position and presentation of large counts",()=>{
  const id=numberPilots[0].id;
  assert.deepEqual(positions.map(x=>x.value),[5,Math.sqrt(26),-2,0,3/4,-1.5]);
  assert.equal(positions[1].groups,"Irrational");
  assert.equal(positions.filter(x=>x.groups.includes("Natural")).length,1);
  for(const value of ["Three billion six million fifty-two.","three billion, six million and fifty two"]) {
    assert.ok(checkPilotStep(id,"first",value)?.correct);
  }
  for(const value of ["8072000009","8,072,000,009","8\u202f072\u202f000\u202f009"]) assert.ok(checkPilotStep(id,"apply",value)?.correct);
  for(const value of ["8,72,000,009","80,720,0009","8.072000009e9","8072000009+0"]) assert.equal(checkPilotStep(id,"apply",value)?.correct,false);
  assert.equal(checkPilotStep(id,"exit","0.375")?.correct,false);
  assert.ok(checkPilotStep(id,"exit","3 / 8")?.correct);
});

test("every rectangular packing and every first split conserve their totals",()=>{
  for(const total of [25,29,35,36,37,41,49]) for(let width=2;width<=12;width++) {
    const {full,left,rows}=pack(total,width);
    assert.equal(full*width+left,total);
    assert.ok(0<=left && left<width);
    assert.equal(rows,Math.ceil(total/width));
  }
  for(const total of [60,72,84,90,198]) for(const [d] of starts(total)) {
    const first=tree(total,d,1);
    assert.equal(first.complete,false);
    assert.deepEqual(first.leaves,[d,total/d]);
    for(let level=1;level<=4;level++) {
      const {leaves,complete}=tree(total,d,level);
      assert.equal(leaves.reduce((p,n)=>p*n,1),total);
      if(complete || level===4) assert.deepEqual(leaves,primeFactors(total));
    }
  }
  assert.equal(primePowers([2,2,3,7]),"2^{2}\\times 3\\times 7");
  const id=numberPilots[2].id;
  for(const value of ["396","2*2*3^2*11","6^2*11","2^2*3^2*11*1"]) assert.equal(checkPilotStep(id,"second",value)?.correct,false);
  assert.ok(checkPilotStep(id,"second","3^2 x 11 x 2^2")?.correct);
});

test("two time lines agree at the least positive multiple and both strips use the largest cut",()=>{
  for(const a of [4,6,8,12,16,78,114]) for(const b of [4,6,8,12,28,130,171]) {
    const {hcf,lcm}=sharedFactors(a,b);
    let cut=Math.min(a,b),time=a;
    while(a%cut || b%cut) cut--;
    while(time%b) time+=a;
    assert.deepEqual([hcf,lcm],[cut,time]);
  }
  const meetings=Array.from({length:51},(_,i)=>i).filter(i=>i%10===0 && i%15===5);
  assert.deepEqual(meetings,[20,50]);
});

test("every layer and rotation exposes the correct number of unit faces without clipping",()=>{
  for(let n=1;n<=6;n++) for(let h=1;h<=n;h++) {
    const faces=stackFaces(n,h);
    assert.equal(faces.length,2*n*n+4*n*h);
    for(let angle=32;angle<392;angle+=30) {
      const visible=projectedFaces(faces,project("Rotate",angle),false);
      assert.equal(visible.length,n*n+2*n*h);
      assert.equal(visible.filter(f=>f.tone===0).length,n*n);
      for(const f of visible) for(const [x,y] of f.points) {
        assert.ok(Math.abs(148*x/n)<179 && Math.abs(148*y/n)<129);
      }
    }
  }
});

test("solutions of the new problems from independently derived quantities",()=>{
  const typed=(i:number,key:string,answer:number|string)=>assert.ok(checkPilotStep(numberPilots[i].id,key,String(answer))?.correct);
  typed(0,"apply",8e9+72e6+9);
  typed(1,"apply",[4,5,6].map(n=>n*17).join(","));
  typed(2,"apply",Math.round(Math.log(1080/(5*2**3))/Math.log(3)));
  typed(2,"transfer",Array.from({length:10},(_,i)=>i+1).find(n=>Number.isInteger(Math.sqrt(300*n)))!);
  typed(3,"second",78/26+130/26);
  typed(3,"apply",(10*3600+42)-(9*3600+58*60+50));
  typed(3,"exit",171-114);
  typed(4,"first",Math.floor(Math.sqrt(149)));
  typed(4,"second",Math.cbrt(-343));
  typed(4,"transfer",Math.sqrt(64)/Math.cbrt(64));
});
