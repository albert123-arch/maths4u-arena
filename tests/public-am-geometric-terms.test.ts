import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amGeometricTermsDeck as deck} from "../src/lib/public-am-geometric-terms-deck";
import {amGeometricTermsLabs,gpExperiment,gpTerm,ratioClues,triples,type AmGeometricTermsModel} from "../src/lib/public-am-geometric-terms-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

function row(a:number,r:number,n:number){
  const terms=[a];
  while(terms.length<n)terms.push(terms.at(-1)!*r||0);
  return terms;
}
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return gpExperiment(q.model as AmGeometricTermsModel,q.seed);
};

test("0606 12.4c · 60 minutes, keys, order of solutions, ratios and equivalent fractions",()=>{
  checkAdditionalHour(deck,"series-geometric-progressions",21,[
    [5,96],-162,7,[5,0,0],"~u_6=ar^5~|~u_6=u_2r^4~",-.5,[-80,160],8,30.375,
    "Term 29 is 10.|All terms have magnitude 10.",[-1.5,-27,40.5],[3,2],[-2,-6,2,6],[-.5,80],
    "No real common ratio fits.",[-2,2,3],[-12,12],"-8,-2/3,5,3/2",[2,2],[-5,1],11,256,432,781.25,
    [4,6],5,[4,27],192,[-3,2],[-3,-2,3,1]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"6","192")&&!good(2,"162")&&!good(3,"6")&&!good(4,"0","0","0"));
  assert(good(6,"-1/2")&&!good(6,"1/2")&&!good(7,"80","-160")&&!good(8,"7"));
  assert(good(9,"243/8")&&!good(9,"30.38")&&good(11,"-3/2","-27","81/2"));
  assert(!good(12,"2","3")&&!good(13,"2","6","-2","-6")&&good(14,"-1/2","80"));
  assert(!good(16,"-2","2","-3")&&!good(17,"12","12")&&good(18,"-8","-4/6","5","3/2"));
  assert(!good(18,"-8","-0.67","5","1.5")&&!good(19,"0","0")&&!good(20,"1","-5")&&!good(21,"-13"));
  assert(!good(22,"512")&&!good(23,"16")&&good(24,"3125/4")&&!good(25,"3","12")&&!good(26,"4"));
  assert(!good(27,"3","18")&&!good(28,"-384")&&!good(29,"3","-2")&&!good(30,"-3","1","3","-2"));
  assert.equal(deck.groups.at(-1)?.start,28);
  assert.deepEqual([1,2,6,7,9,11,22,23,24,28].map(n=>labAt(n).value),[96,-162,-.5,-80,30.375,-27,256,432,781.25,192]);
  assert.equal(labAt(25).terms.findIndex(x=>x<7),4);
  assert.equal(labAt(26).terms.indexOf(405)+1,5);
  const comp=labAt(27);
  assert.equal(comp.terms.findIndex((t,i)=>t>comp.comparison[i])+1,4);
});

test("0606 12.4c · all settings against repeated multiplication and independent multiplier checks",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amGeometricTermsLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=gpExperiment(key as AmGeometricTermsModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.report,/undefined|NaN|Infinity/);
      for(const tex of d.reason)if(!seen.has(tex)){
        assert(!tex.includes("0^{0}"));
        katex.renderToString(tex,{throwOnError:true,strict:"error"});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      if(d.triple){
        const [p,q,t]=d.terms;
        assert.equal(d.match,p===0?q===0&&t===0:q*(q/p)===t);
      }else{
        assert.deepEqual(d.terms,row(d.a,d.r,d.terms.length));
        assert.equal(d.value,d.terms[d.n-1]??null);
        if(d.plan){
          assert.equal(d.valid,d.v>=d.plan.first&&d.v<=d.plan.end);
          assert.equal(d.n-1,d.v-d.plan.first);
        }
      }
    }
    scan([]);
  }
  assert.equal(gpTerm(5,0,1),5);
  assert.equal(gpTerm(5,0,4),0);
  assert.equal(gpTerm(10,-1,29),10);
});

test("0606 12.4c · all real branches for the prepared clues and algebraic triples",()=>{
  const expected=[[[3,2]],[[-2,-6],[2,6]],[[-.5,80]],[],[[-2,3],[2,3]],[[-3,2],[3,-2]],[[-2,7],[2,7]],[[-.5,-32],[.5,32]]];
  for(const [ix,[i,left,j,right]] of ratioClues.entries()){
    const {ratios,starts}=gpExperiment("amRatioClues",[ix+1,0,2]);
    assert.deepEqual(ratios.map((r,k)=>[r,starts[k]]),expected[ix]);
    for(const [k,r] of ratios.entries()){
      const seq=row(starts[k],r,j);
      assert.deepEqual([seq[i-1],seq[j-1]],[left,right]);
    }
  }
  const roots=triples.map((_,i)=>Array.from({length:26},(_,j)=>j-13).flatMap(x=>{
    const trial=gpExperiment("amTripleGP",[i+1,x,2]);
    return trial.match?[[x,trial.factor]]:[];
  }));
  assert.deepEqual(roots,[[[-12,"-3"],[12,"3"]],[[-8,"-2/3"],[5,"3/2"]],[[2,"2"]],[[-5,"0"],[1,"2"]],
    [[-13,"-4/3"],[11,"4/3"]],[[-3,"-2"],[3,"1"]],[[-3,"-1"],[5,"1"]]]);
  assert(labAt(19).square&&!labAt(19).match);
});

test("0606 12.4c · six examples and independent study",()=>{
  assert.equal(row(4,3,4)[3],108);
  assert.equal(row(-16,-.5,5)[4],-1);
  for(const r of [-2,2]){
    const a=row(7,r,5);
    assert.deepEqual([a[2],a[4]],[28,112]);
  }
  for(const [a,r] of [[-4,-1],[4,1]])assert.deepEqual(row(a,r,3),[a,4,a]);
  assert.equal(row(12,2,5)[4],192);
  for(const [a,r] of [[32,.5],[-32,-.5]])assert.deepEqual(row(a,r,4).filter((_,i)=>i%2),[16,4]);
  const terms=row(5,-3,7);
  assert.deepEqual([terms[1],terms[4],terms[6]],[-15,405,3645]);
  for(const [x,r] of [[-13,-.5],[7,2]])assert.deepEqual(row(x-3,r,3),[x-3,8,x+9]);
  assert.equal(row(640,.75,4)[3],270);
});
