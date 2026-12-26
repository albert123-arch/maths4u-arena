import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amArrangementsDeck as deck} from "../src/lib/public-am-arrangements-deck";
import {arrangementExperiment,type AmArrangementsModel} from "../src/lib/public-am-arrangements-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const card=deck.fullLesson[n-1];
  return arrangementExperiment(card.model as AmArrangementsModel,card.seed);
};
const cards="ABCDEFGH";
const signature=(s:string)=>[...s].sort().join("");
// Build every row by inserting one new card into all possible places.
const rows=[[""]];
for(const letter of cards){
  rows.push(rows.at(-1)!.flatMap(row=>Array.from({length:row.length+1},(_,i)=>row.slice(0,i)+letter+row.slice(i))));
}
const gap=(row:string,a="A",b="B")=>Math.abs(row.indexOf(a)-row.indexOf(b))-1;

test("0606 11.3a · all answers, alternatives, routes and formulae",()=>{
  checkAdditionalHour(deck,"count-arrangements",21,[
    120,"~6!~",[120,240],[6,30240],[2,0],[6,1440],120,"DCABEF|FEBCAD",[720,4320],36,
    "~4!\\times4!~|~3!\\times4\\times4!~",[3,144],10080,600,[720,480],[12,8,4],[240,480],[6,5],
    30240,2,480,"ACB|BCA",[4,96],960,48,336,[17280,14400],120,5760,[480,1920,2640]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(1,"240/2")&&!good(1,"720")&&!good(3,"240","120")&&!good(4,"6","5040"));
  assert(!good(5,"0","2")&&!good(6,"5","1440")&&!good(7,"240")&&!good(8,"DCABEF"));
  assert(!good(11,"~4!\\times4!~")&&!good(14,"1200")&&!good(16,"4","8","12"));
  assert(!good(19,"10080")&&!good(21,"720")&&!good(24,"1440")&&!good(25,"72"));
  assert(!good(28,"2880")&&!good(30,"480","2880","2640"));
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    for(const tex of d.reason)katex.renderToString(tex,{throwOnError:true,strict:"error"});
    if(d.row)assert.equal(signature(d.row),d.pool);
  }
  for(const q of [1,7,10,13,14,19,21,24,25,26,28,29])assert.equal(problem(q).total,Number(deck.fullLesson[q-1].answer));
});

test("0606 11.3a · fixed places, either end and empty middle",()=>{
  const rules=[(s:string)=>s[0]==="A",(s:string)=>s[0]==="A"||s.at(-1)==="A",
    (s:string)=>s[0]==="A"&&s.at(-1)==="B",(s:string)=>signature(s[0]+s.at(-1))==="AB",
    (s:string)=>s.slice(1,-1).includes("A"),(s:string)=>s[1]==="A"];
  for(let n=2;n<=8;n++){
    for(const [i,rule] of rules.entries()){
      const valid=new Set(rows[n].filter(rule)),samples=new Set<string>();
      for(let j=0;j<12;j++){
        const d=arrangementExperiment("amRowPins",[n,i,j,2]);
        assert.equal(d.total,valid.size);
        if(d.total){assert(valid.has(d.row));samples.add(d.row);}
        else assert.equal(d.row,"");
      }
      assert.equal(samples.size,Math.min(12,valid.size));
    }
  }
});

test("0606 11.3a · packed rows preserve the inner order restriction and expose every possible opening",()=>{
  for(let n=2;n<=8;n++)for(let k=2;k<=4;k++)for(const free of [0,1]){
    const block=cards.slice(0,k);
    const valid=new Set(rows[n].filter(row=>free?[...row].some((_,i)=>signature(row.slice(i,i+k))===block):row.includes(block)));
    const openings=new Set<string>();
    for(let j=0;j<24;j++)for(let p=0;p<7;p++){
      const d=arrangementExperiment("amRowBundle",[n,k,p,free,j,2]);
      assert.equal(d.total,valid.size);
      if(k>n){assert.equal(d.row,"");continue;}
      assert(valid.has(d.row));
      assert.equal(d.row.slice(d.place,d.place+k),d.word);
      assert.equal(d.place,p%(n-k+1));
      openings.add(d.word);
    }
    assert.equal(openings.size,k>n?0:free?rows[k].length:1);
  }
});

test("0606 11.3a · all distance bars agree with explicit rows and a required direction halves the count",()=>{
  for(let n=2;n<=8;n++){
    const counts=Array(n-1).fill(0) as number[];
    for(const row of rows[n])counts[gap(row)]++;
    for(let g=0;g<=6;g++)for(let p=0;p<7;p++)for(const direction of [0,1,2]){
      const d=arrangementExperiment("amRowDistance",[n,g,p,direction,2]);
      assert.deepEqual(d.bars,counts.map(v=>direction===2?v/2:v));
      assert.equal(d.total,d.bars[g]??0);
      if(g>n-2){assert.equal(d.row,"");continue;}
      assert.equal(signature(d.row),d.pool);
      assert.equal(gap(d.row),g);
      assert.equal(d.row[d.place],direction===1?"B":"A");
    }
    assert.equal(counts.reduce((s,v)=>s+v,0),rows[n].length);
  }
});

test("0606 11.3a · gaps, including both ends, count apart rows once and reject a shared gap",()=>{
  for(let n=2;n<=8;n++){
    const valid=new Set(rows[n].filter(s=>gap(s)>0));
    for(let a=1;a<=7;a++)for(let b=1;b<=7;b++){
      const d=arrangementExperiment("amRowSpaces",[n,a,b,2]);
      assert.equal(d.total,valid.size);
      assert.equal(d.total+d.together,rows[n].length);
      if(a>=n||b>=n){assert.equal(d.row,"");continue;}
      assert.equal(signature(d.row),d.pool);
      assert.equal(valid.has(d.row),a!==b);
      assert.equal(gap(d.row),Math.abs(a-b));
    }
  }
});

test("0606 11.3a · four disjoint cells classify all rows including the overlap",()=>{
  const cell=(s:string)=>Number(gap(s)>0)*2+Number(gap(s,"C","D")>0);
  for(let n=4;n<=8;n++){
    const counts=[0,0,0,0];
    for(const row of rows[n])counts[cell(row)]++;
    const [both,ab,cd,neither]=counts;
    for(let rule=0;rule<=4;rule++)for(let j=0;j<4;j++){
      const d=arrangementExperiment("amRowPairs",[n,rule,j,2]);
      assert.deepEqual(d.cells,counts);
      assert.equal(d.total,[both,ab,ab+cd,neither,rows[n].length-neither][rule]);
      assert.equal(cell(d.row),j);
      assert.equal(signature(d.row),d.pool);
      assert.equal(d.focus.includes(j),[j===0,j===1,j===1||j===2,j===3,j!==3][rule]);
    }
  }
});
