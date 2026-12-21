import test from "node:test";
import assert from "node:assert/strict";
import {eventsDeck as deck} from "../src/lib/public-events-deck";
import {checkLesson} from "./public-lesson-checks";
import {overlap,repeat,tree} from "../src/lib/public-events-tools";

test("8.5 combined events, disjoint paths and exit checks",()=>{
  checkLesson(deck,[
        "A single roll is a 1 or a 4|A ticket is an even number or an odd number","7/15","1/4","7/20","3/8,5/8","8/15",
    "7/10,3/10","1/2","3/8","1/6","5/12,3/4","One pupil in both groups was counted twice",
    "3/20","3/10,3/10","35/144","6/25","The colour kept out changes the composition for the second draw","3/5",
    "7/12","17/25","93/100","Safe then unsafe|Unsafe then safe","1/2,7/10","9/20",
    "Independent and overlapping","4/15,1/5","Their union has probability 0.7|They are dependent",6,"3/4","4/5,16/25",
    "8/27","81/256","61/125","32/81",4,
    "9/25","7/12","Overlapping and dependent"
  ],[1,7,13,19,25,31,36],[1,2,5,7,9,11,13,15,18,19,20,23,25,27,30,31,33,35,36,37,38],4);
});
test("Different and same paths partition the tree, just as a union and its complement partition a Venn diagram",()=>{
  for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++)for(let d=1;d<=6;d++){
    const counts=[a,b,c,d],p=tree([...counts,5]),v=overlap([...counts,1]);
    assert.equal(p.hit,a*d+b*c);
    assert.equal(p.hit+tree([...counts,6]).hit,p.n);
    assert.equal(p.n,(a+b)*(c+d));
    assert.equal(v.hit+overlap([...counts,4]).hit,v.n);
    assert.equal(v.independent,a*c===b*d);
  }
  assert.equal(overlap([3,0,4,3,2]).independent,false);
});
test("Enumerate binary paths for the repeated spinner",()=>{
  for(let k=2;k<=5;k++){
    const paths=Array.from({length:2**k},(_,i)=>i.toString(2).padStart(k,"0"));
    const wins=paths.map(x=>x.split("1").length-1);
    const expected=[k,0,-1,1].map(count=>wins.reduce((p,j)=>p+((count<0?j>0:j===count)?2**j*3**(k-j):0),0));
    for(let mode=1;mode<=4;mode++){
      const t=repeat([2,3,k,mode]);
      assert.equal(t.hit,expected[mode-1]);
      assert.equal(t.rows.at(-1),t.hit/5**k);
    }
  }
});
