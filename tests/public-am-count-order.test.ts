import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCountOrderDeck as deck} from "../src/lib/public-am-count-order-deck";
import {countOrder,placementCount,type AmCountOrderModel} from "../src/lib/public-am-count-order-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const card=deck.fullLesson[n-1];
  return countOrder(card.model as AmCountOrderModel,card.seed);
};
const sorted=(s:string)=>[...s].sort().join("");
// Construct records by extending prefixes, independently of the lesson lists.
function words(n:number,r:number){
  let result=[""];
  const alphabet=[..."ABCDEFGHI".slice(0,n)];
  for(let i=0;i<r;i++)result=result.flatMap(p=>alphabet.filter(c=>!p.includes(c)).map(c=>p+c));
  return result;
}

test("0606 11.1 · order tests, duplicate detection, complete choices and ordered counts",()=>{
  checkAdditionalHour(deck,"count-factorial-notation",21,[
    "Permutation","Only the entry order","A left, centre and right display|A first, second and third ranking",
    [1,2],1,"BAC|BCA",[6,24],"CDBA",[24,120],[24,96],20,10,[6,15],[28,56],7,"BD",
    [4,6,4,1],[1,5,1],[10,10,5,1],[10,10,20],15,60,[6,10],"~(6\\times5\\times4)/6~",35,1680,84,15,120,[6,56]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"Combination")&&!good(4,"2","1")&&!good(6,"BAC"));
  assert(good(7,"12/2","48/2")&&!good(7,"24","6"));
  assert(!good(11,"10")&&!good(12,"20")&&!good(15,"21"));
  assert(!good(18,"0","5","1")&&!good(19,"10","10","5","0"));
  assert(!good(23,"3","20")&&!good(26,"70")&&!good(30,"6","336"));
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    for(const tex of d.reason)katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
});

test("0606 11.1 · swapping positions preserves every member and changes the ordered record",()=>{
  for(let n=2;n<=5;n++)for(let move=0;move<=2;move++)for(const order of [0,1]){
    const d=countOrder("amSwapTest",[n,order,move,2]);
    assert.equal(sorted(d.after),d.before);
    assert.notEqual(d.after,d.before);
    assert.equal(d.total,order?words(n,n).length:1);
    assert.equal(d.ordered,!!order);
    if(move===0)assert.equal(d.after.slice(2),d.before.slice(2));
    if(move===1)assert.equal([...d.after].reverse().join(""),d.before);
    if(move===2)assert.equal(d.after.at(-1),d.before[0]);
  }
});

test("0606 11.1 · starter lists partition all rows with no omissions or duplicates",()=>{
  for(const n of [3,4,5]){
    const all=words(n,n),seen=new Set<string>();
    for(let shift=0;shift<n;shift++){
      const d=countOrder("amRowStarters",[n,shift,1]);
      assert.deepEqual(d.lines,all.filter(s=>s.startsWith(d.starter)));
      assert.equal(d.lines.length*n,d.total);
      for(const s of d.lines){assert(!seen.has(s));seen.add(s);}
    }
    assert.deepEqual([...seen],all);
  }
  assert.deepEqual(problem(6).lines,["BAC","BCA"]);
  assert.deepEqual(problem(8).lines.filter(s=>!["CABD","CADB","CBAD","CBDA","CDAB"].includes(s)),["CDBA"]);
});

test("0606 11.1 · grid reflection keeps exactly one record per unordered pair",()=>{
  for(let n=2;n<=8;n++)for(let partner=0;partner<=6;partner++){
    const d=countOrder("amPairGrid",[n,1,partner,2]),e=countOrder("amPairGrid",[n,0,partner,2]);
    assert.deepEqual(d.pairs,words(n,2));
    assert.deepEqual(e.pairs,[...new Set(d.pairs.map(sorted))]);
    assert.equal(d.total,2*e.total);
    assert(d.pairs.includes(d.partner+"A")&&e.pairs.includes("A"+d.partner));
    assert(!e.pairs.includes(e.partner+"A"));
    for(const pair of d.pairs)assert.notEqual(pair[0],pair[1]);
  }
});

test("0606 11.1 · team lists, complements and boundary cases agree with all subsets",()=>{
  for(const n of [4,5,6]){
    const all=Array.from({length:2**n},(_,mask)=>[..."ABCDEF".slice(0,n)].filter((_,i)=>mask&1<<i).join(""));
    for(let r=0;r<=6;r++){
      const d=countOrder("amTeamList",[n,r,2]);
      assert.deepEqual(d.lists.map(t=>t.team),all.filter(s=>s.length===r).sort());
      assert.equal(d.total,d.lists.length);
      assert.equal(d.sizes.reduce((x,y)=>x+y),all.length);
      if(r>n){assert.equal(d.total,0);continue;}
      assert.equal(d.sizes[r],d.sizes[n-r]);
      assert.deepEqual(d.lists.map(t=>t.out).sort(),all.filter(s=>s.length===n-r).sort());
      for(const {team,out} of d.lists)assert.equal(sorted(team+out),d.pool);
    }
  }
  assert.equal(problem(20).lists.filter(t=>t.team.includes("A")).length,10);
});

test("0606 11.1 · every fixed membership appears equally often in the assignment list",()=>{
  assert.equal(placementCount(5,0),1);
  assert.equal(placementCount(4,6),0);
  for(let n=4;n<=9;n++)for(const r of [2,3,4]){
    const d=countOrder("amRoleCount",[n,r,1,0]),e=countOrder("amRoleCount",[n,r,0,2]);
    const records=words(n,r),counts=new Map<string,number>();
    for(const row of records)counts.set(sorted(row),1+(counts.get(sorted(row))??0));
    assert.equal(d.total,records.length);
    assert.equal(e.total,counts.size);
    assert.deepEqual(d.lines,records.filter(s=>sorted(s)===d.before));
    assert.deepEqual([...new Set(counts.values())],[d.copies]);
    assert.equal(e.copies*e.total,d.total);
  }
});
