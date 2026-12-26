import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amTurningDeck as d} from "../src/lib/public-am-turning-deck";
import {amTurningLabs,turningData} from "../src/lib/public-am-turning-tools";
import {activities,isActivity} from "../src/lib/public-activities";
import {lessonBook,readingLinks} from "../src/lib/public-lesson";
import {assess} from "../src/lib/public-number-tools";

test("0606 2.1 has a self-contained hour and a complete route to the original reader",()=>{
  const book=lessonBook(d);
  assert.equal(book.code,"0606");
  assert.equal(book.chapters["2"],"Quadratic functions");
  assert.equal(d.groups.reduce((n,g)=>n+g.min,0),60);
  assert.equal(d.examples.length,d.groups.length);
  assert.equal(d.fullLesson.length,29);
  assert.equal(new Set(d.fullLesson.map(q=>q.prompt)).size,29);
  assert.equal(new Set(d.hour).size,21);
  assert.deepEqual(d.hour.slice(-3),[27,28,29]);
  for(const [i,g] of d.groups.entries()){
    assert(g.picks.every(n=>n>=g.start&&n<(d.groups[i+1]?.start??30)));
    assert.deepEqual(readingLinks(d,g),{reader:d.reader,revision:d.reader+"?view=revision"});
  }
  assert.equal(d.reader,"/courses/maths4u-0606/topics/addmaths-0606-quadratics-simultaneous-turning-point");
  function typeset(text:string){
    const parts=text.split("~");
    assert.equal(parts.length%2,1,text);
    for(let i=1;i<parts.length;i+=2)katex.renderToString(parts[i],{throwOnError:true,strict:"error"});
    assert.doesNotMatch(text,/textbook|coursebook|past paper|exercise \d|[\u0400-\u04ff]/i);
  }
  for(const text of [...d.examples.flat(),...(d.notes??[]).flat(),d.hook,d.objective,d.homework,d.success,...d.groups.map(g=>g.aim)])typeset(text);
  for(const [i,q] of d.fullLesson.entries()){
    assert.equal(q.n,i+1);
    assert.equal(q.steps.length,2);
    for(const t of [q.title,q.prompt,q.hint,...q.steps,...q.choices??[]])typeset(t);
  }
  for(const {model,seed} of [d.intro,...d.fullLesson]){
    assert(isActivity(model));
    const lab=activities[model];
    assert.equal(lab.fields.length,seed.length);
    lab.fields.forEach(([,lo,hi,step],i)=>{
      assert(seed[i]>=lo&&seed[i]<=hi&&Number.isInteger((seed[i]-lo)/step));
    });
    assert.doesNotMatch(lab.result(seed),/NaN|Infinity|undefined/);
  }
});

test("0606 2.1 checks all original results independently and accepts equivalent inputs",()=>{
  // Find the stationary point from the derivative, then evaluate the original polynomial.
  function vertex(a:number,b:number,c:number){
    const x=-b/(2*a);
    return [x,(a*x+b)*x+c];
  }
  const heights=(xs:number[],f:(x:number)=>number)=>xs.map(f);
  const ends=(ys:number[])=>[Math.min(...ys),Math.max(...ys)];
  const up=heights([-2,2],x=>(x-4)**2+1),down=heights([-2,1,2],x=>5-(x-1)**2);
  const target=[
    6/2,3*3,4-3*3,vertex(1,-10,7),"~(x+6)^2-38~",
    vertex(3,12,7),vertex(-2,12,-7)[1],"The vertex stays at (1, 3).|The maximum is 3.",[1+2,2*(-1-1)**2+3],4,
    [16/4,16/8],7-2*9,vertex(3,12,5)[1],vertex(-2,16,-27),vertex(-3,-6,-8)[1],vertex(2,-6,1),
    6-vertex(1,-8,0)[1],7-vertex(-2,12,0)[1],(2-6)/4,[-6,6],vertex(2,-8,16)[1],
    ends(up),ends(down),[-3,1],Math.min(...heights([0,1,2,3,4],n=>2*n*n-6*n+9)),[3,3*(16/2-3)],
    vertex(-3,12,-8),vertex(4,4,9)[1],12-(3-4)**2
  ];
  assert.equal(target.length,d.fullLesson.length);
  for(const [i,q] of d.fullLesson.entries()){
    const answers=String(target[i]).split(q.choices?"|":",");
    assert(assess(q,answers).correct,q.title);
    assert(!assess(q,[]).correct);
    assert(!assess(q,answers.map(()=>"")).correct);
    assert(!assess(q,answers.map(()=>"99")).correct);
    if(q.choices){
      for(const opt of q.choices)assert.equal(assess(q,[opt]).correct,answers.length===1&&answers.includes(opt));
      assert(!assess(q,[...answers,answers[0]]).correct);
    }else{
      assert(assess(q,answers.map(v=>String(2*Number(v))+"/2")).correct);
      if(answers.length>1){
        assert.equal(assess(q,answers.toReversed()).correct,q.format==="set");
        assert(!assess(q,[answers[0],answers[0]]).correct);
      }
    }
  }
  assert(assess(d.fullLesson[15],["3/2","-7/2"]).correct);
  assert(!assess(d.fullLesson[15],["3/0","-7/2"]).correct);
  assert(!assess(d.fullLesson[15],["1.5","-3.51"]).correct);
  for(const b of [-6,6])assert.equal(vertex(1,b,10)[1],1);
});

test("0606 2.1 symmetric points, inversion and moving closed intervals agree with sampled values",()=>{
  for(const h of [-4,-1.5,0,2.5,4])for(const k of [-16,-0.5,0,16])for(const a of [-4,-1,1,4]){
    const seed=[h,k,Math.abs(a),Number(a<0)];
    for(const dist of [0,0.5,1,2]){
      const t=turningData("amPair",[...seed,dist]);
      assert.equal(t.f(t.left),t.f(t.right));
      assert.equal(t.f(t.right),k+a*dist*dist);
      assert.equal(t.kind,a>0?"Minimum":"Maximum");
      assert.equal(t.f(h),k);
    }
    for(let centre=-3;centre<=3;centre+=0.5)for(const radius of [0.5,1,1.5,2]){
      const t=turningData("amBounds",[...seed,centre,radius]);
      const sample=Array.from({length:8*radius+1},(_,i)=>{
        const x=centre-radius+i/4;
        return a*x*x-2*a*h*x+(a*h*h+k);
      });
      assert.deepEqual([t.low,t.high],[Math.min(...sample),Math.max(...sample)]);
      assert(t.left<=t.nearest&&t.nearest<=t.right);
    }
  }
  assert.equal(amTurningLabs.amBounds.result(d.fullLesson[25].seed),"On [1, 3] the minimum is 7 and the maximum is 15.");
  assert.equal(amTurningLabs.amBounds.result(d.fullLesson[28].seed),"On [0, 3] the minimum is -4 and the maximum is 11.");
});
