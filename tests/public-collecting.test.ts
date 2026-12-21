import test from "node:test";
import assert from "node:assert/strict";
import {collectingDeck as deck} from "../src/lib/public-collecting-deck";
import {checkLesson} from "./public-lesson-checks";
import {collectingLabs,groupsFor,rates,records,sample,scores,support,twoWay} from "../src/lib/public-collecting-tools";

test("4.1 both data investigations, original responses and the 60-minute selection",()=>{
  checkLesson(deck,[
    "Main travel mode","One observed value",5,"The mean distance of the five journeys",24,"Journey duration in minutes",
    "Categorical","Bus service number|Library card number","Ordered categories","Categorical","Frequency of each mode",2,
    "Discrete numerical",6,"0","Discrete numerical",9,"Discrete numerical","2/5",
    "Continuous numerical","Distance travelled",5,"Yes, both round to 4 cm","Continuous then discrete",3,
    "On how many days did you visit the library last week?",2,0,2,"0–2, 3–4, 5–7","It praises the library before asking","Ask two separate questions",
    [4,3,1],13,5,10,[5,5,5],"Circle was the most frequent result in this trial",
    "Primary","Secondary","Primary","Secondary","Primary, secondary","Primary","Last year’s reported figure",
    "Survey","Observation","Measurement","Experiment","Existing records","Ball used|Distance from release to finish",24,
    24,"1/3",75,75,50,50,"Randomly select four from each area",
    "Categorical then discrete",40,24,"1/9",26,"Count journeys on each route",
    14,22,25,8,[19,21],"3/8",1,
    "A",[60,60],25,50,"80% of respondents support it",[16,76],"75% of the passengers surveyed prefer an earlier departure",
    "Categorical then continuous","Secondary",13
  ],[1,7,13,20,26,33,39,46,53,60,66,73,80],[1,5,7,11,13,17,20,23,26,30,33,36,39,43,46,50,53,58,60,64,66,70,73,78,80,81,82],11);
  for(const [i,kind] of ["Categorical","Categorical","Discrete","Continuous","Continuous"].entries()){
    const explanation=collectingLabs.dataField.result([i+1]);
    assert.ok(explanation.startsWith(kind+" · "),explanation);
    assert.ok(!records[i].slice(1,6).includes(explanation));
  }
  const entries=records[2].slice(1,6).map(Number);
  const counts="CSCTSCSC".split("");
  const numbers=[
    entries.length,6*4,records[1].slice(1,6).filter(n=>n==="19").length,entries.reduce((a,b)=>a+b,0),
    4*2+1,entries.filter(n=>n===2).length+"/5",Math.round(4.6),3,2,0,2,
    ["C","S","T"].map(k=>counts.filter(c=>c===k).length),2*5+3,18-6-7,10,[6-1,4+1,5],4*6,12*2,"1/3",600/8,100*(8-2)/8,
    100*(9+3)/24,100*(6-2)/8,9+14+17,12*2,"1/9",13*2,14,9+13,14+11,37-10-6-13,[12+8-1,6+14+1],
    "3/8",26+19-21-23,[100*6/10,100*15/25],100*(14-9)/20,100*(4+21)/(10+40),[16,80-4],32-11-8
  ];
  assert.deepEqual(deck.fullLesson.filter(c=>!c.choices).map(c=>c.answer),numbers.map(String));
});
test("4.1 check survey boundaries, selection frames, allowed scores and unknown responses",()=>{
  const hits=(q:number)=>Array.from({length:8},(_,i)=>groupsFor(q,i).filter(b=>b.hit).length);
  assert.deepEqual(hits(2),[1,1,2,1,2,1,1,1]);
  assert.deepEqual(hits(3),[0,1,1,1,1,1,1,1]);
  assert.deepEqual(hits(4),Array(8).fill(1));
  for(let x=0;x<12;x++){
    for(const [mode,n,walk] of [[1,8,6],[2,8,2],[3,8,4],[4,24,12]]){
      const s=sample(mode,x);
      assert.equal(s.walk,walk);
      assert.equal(s.n,n);
      assert.equal(s.entries.filter(e=>e.walk).length,12);
      if(mode===3)assert.equal(s.entries.filter(e=>e.near&&e.chosen).length,4);
    }
  }
  assert.deepEqual(scores([4,2]),[0,.5,1,1.5,2,2.5,3,3.5,4]);
  assert.deepEqual(support([16,4,60]),{least:16,most:76,replies:20,total:80});
  assert.match(collectingLabs.collectExperiment.result([5,5,5]),/Circle and Square and Triangle/);
  assert.match(collectingLabs.collectExperiment.result([0,0,0]),/No observations/);
});
test("4.1 both ways to calculate totals, exact proportion comparisons and ties",()=>{
  for(let a=0;a<=30;a++)for(let b=1;b<=30;b++)for(let c=0;c<=30;c++)for(const d of [1,9,18,30]){
    const [x,y,z]=twoWay([a,b,c,d]);
    assert.equal(z[2],x[2]+y[2]);
    assert.equal(z[2],z[0]+z[1]);
    const left=a/(a+b),right=c/(c+d);
    assert.equal(rates([a,b,c,d]).result,left===right?"Same proportion":left>right?"Higher in A":"Higher in B");
  }
});
