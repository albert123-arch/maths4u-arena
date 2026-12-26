import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amRestrictedOrdersDeck as deck} from "../src/lib/public-am-restricted-orders-deck";
import {restrictedExperiment,type AmRestrictedOrdersModel} from "../src/lib/public-am-restricted-orders-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return restrictedExperiment(q.model as AmRestrictedOrdersModel,q.seed);
};
// Directly list ordered strings, independently of the products used by the models.
function orders(pool:string,r:number):string[]{
  if(r===0)return [""];
  return [...pool].flatMap(c=>orders(pool.replace(c,""),r-1).map(s=>c+s));
}

test("0606 11.3b · exact keys, timed route, mathematical notation and common mistakes",()=>{
  checkAdditionalHour(deck,"count-ordered-selections",21,[
    210,210,[294,210],"ABC|DEA|CDB",[336,2688],60,[1680,1344],360,120,[150,30],72,
    [360,300],30,"6013|2504",27216,18,[20,32,52],300,[105,75],750,"~9+4\\times8~",5880,
    [40,8,3],73,[96,96],12,[1,2],2688,[336,1176,1512],134
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(1,"420/2")&&!good(1,"35")&&!good(3,"210","294")&&!good(4,"ABC","DEA"));
  assert(!good(6,"20")&&!good(7,"1344","1680")&&!good(8,"180")&&!good(9,"150"));
  assert(!good(12,"300","360")&&!good(14,"0361","6013","2504")&&!good(15,"30240"));
  assert(!good(17,"20","32","50")&&!good(18,"360")&&!good(20,"720")&&!good(23,"3","8","40"));
  assert(!good(24,"74")&&!good(25,"96","97")&&!good(27,"2","1")&&!good(30,"135"));
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    assert(d.valid);
    for(const tex of d.reason)katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
  for(const q of [1,2,6,8,9,11,15,16,18,20,22,24,26,28,30])assert.equal(problem(q).total,Number(deck.fullLesson[q-1].answer));
});

test("0606 11.3b · a ban applies at the chosen position and leaves A available elsewhere",()=>{
  for(let n=2;n<=10;n++)for(let r=1;r<=5;r++){
    const list=orders("ABCDEFGHIJ".slice(0,n),r);
    const absent=list.filter(s=>!s.includes("A")).length;
    for(let shift=0;shift<5;shift++){
      const position=shift%r,fixed=list.filter(s=>s[position]==="A").length;
      for(const rule of [0,1,2,3]){
        const d=restrictedExperiment("amSlotBan",[n,r,shift,rule,2]);
        assert.equal(d.total,[list.length,fixed,list.length-fixed,absent][rule]);
        assert.equal(d.valid,n>=r);
        assert.equal(d.vacant[0],position);
        assert.equal(new Set(d.vacant).size,r);
        assert.equal(d.factors.reduce((x,y)=>x*y,1),d.total);
      }
    }
  }
});

test("0606 11.3b · the four membership cases include both, exactly one and impossible branches",()=>{
  for(let n=2;n<=10;n++)for(let r=1;r<=5;r++){
    const list=orders("ABCDEFGHIJ".slice(0,n),r);
    const hist=[0,0,0,0];
    for(const line of list)hist[Number(!line.includes("A"))*2+Number(!line.includes("B"))]++;
    const [ab,a,b,none]=hist;
    for(let rule=0;rule<=5;rule++){
      const d=restrictedExperiment("amRoleCases",[n,r,rule,2]);
      assert.deepEqual(d.cells,hist);
      assert.equal(d.total,[ab+a,b+none,ab,a+b,list.length-none,none][rule]);
      assert.equal(d.total,d.selected.reduce((s,i)=>s+hist[i],0));
    }
  }
});

test("0606 11.3b · codes retain the zero prefix while integer counts exclude its entire branch",()=>{
  for(let m=3;m<=9;m++)for(let r=2;r<=5;r++){
    const codes=new Set(orders("0123456789".slice(0,m+1),r));
    const numbers=new Set([...codes].filter(s=>s[0]!=="0"));
    for(let i=0;i<10;i++){
      const c=restrictedExperiment("amZeroLead",[m,r,0,i,2]),d=restrictedExperiment("amZeroLead",[m,r,1,i,2]);
      assert.equal(c.total,codes.size);
      assert.equal(d.total,numbers.size);
      assert.equal(c.total-d.total,c.fixed);
      if(c.valid){
        assert(codes.has(d.sample));
        assert.equal(d.sample[0],String(i%(m+1)));
        assert.equal(numbers.has(d.sample),d.note==="This example counts.");
      }else assert.equal(d.sample,"");
    }
  }
});

test("0606 11.3b · zero, nonzero even and odd endings partition every length, including an empty middle",()=>{
  for(let m=3;m<=9;m++)for(let r=2;r<=5;r++){
    const values=orders("0123456789".slice(0,m+1),r).filter(s=>s[0]!=="0");
    const counts=[0,0,0];
    for(const s of values)counts[s.endsWith("0")?0:Number(s)%2?2:1]++;
    const [zero,evens,odds]=counts;
    for(const rule of [0,1,2,3]){
      const d=restrictedExperiment("amLastDigit",[m,r,rule,2]);
      assert.deepEqual(d.amounts,counts);
      assert.equal(d.total,[zero+evens,odds,zero,evens][rule]);
      if(r===2)assert.equal(d.mid,1);
    }
  }
});

test("0606 11.3b · each of 6300 strict boundaries and their inclusive versions match direct comparisons",()=>{
  for(let m=3;m<=9;m++){
    const values=orders("0123456789".slice(0,m+1),3).filter(s=>s[0]!=="0");
    for(let t=100;t<1000;t++){
      const target=String(t),args=[m,...target.split("").map(Number)];
      const strict=restrictedExperiment("amFirstDifference",[...args,0,2]);
      const inclusive=restrictedExperiment("amFirstDifference",[...args,1,2]);
      const counts=[0,0,0];
      for(const v of values)if(v>target)counts[v[0]!==target[0]?0:v[1]!==target[1]?1:2]++;
      assert.deepEqual(strict.rows.map(row=>row.count),counts);
      assert.equal(strict.total,counts.reduce((s,x)=>s+x,0));
      assert.equal(inclusive.total,strict.total+Number(values.includes(target)));
      assert.equal(strict.equal,Number(values.includes(target)));
    }
  }
  assert.deepEqual(problem(23).rows.map(row=>row.count),[40,8,3]);
  assert.equal(problem(25).rows[2].active,false);
});
