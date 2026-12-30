import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsFractionalDeck as deck} from "../src/lib/public-fp1-reciprocal-fractional-roots-deck";
import {fractionTrial,fp1RootsFractionalLabs,type FP1RootsFractionalModel} from "../src/lib/public-fp1-reciprocal-fractional-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {fromRoots,substituteRatio,valueAt} from "../src/lib/public-fp1-roots";
import katex from "katex";


test("9231 FP1 1.6 · Reciprocal and fractional transformations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_fractional_transformations",21,[
    [5,0,-1,2],"2/3",11,2,"5/2","-1/4",[2,2],"~3+1/y~",[-2,3,1],-44,-3,2,4,[-5,-4],
    "Every allowed input has that output",1,3,3,14,1,3,16,[7,27],15,"All permitted inputs give the excluded inverse value three",2,14,[8,5],-3,[-1,2]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"4/6")&&ok(5,"2.5")&&ok(6,"-0.25"));
  assert(!ok(1,"5","-1","0","2")&&!ok(4,"4")&&!ok(6,"1/4")&&!ok(9,"2","-3","-1")&&!ok(14,"5","4")&&!ok(20,"3")&&!ok(27,"-14")&&!ok(30,"2","-1"));
});
test("Clearing denominators preserves each allowed fractional image",()=>{
  for(const z of [[-2,1],[-2,1,1],[-2,0,1,3]]){
    const p=fromRoots(z),q=substituteRatio(p,1,2,1,-1);
    assert.equal(q.findIndex(c=>c!==0),z.filter(x=>x===1).length);
    for(const v of z)if(v!==1)assert(Math.abs(valueAt(q,(v+2)/(v-1)))<1e-10);
    assert.equal(valueAt(q,1),3**z.length);
  }
});
test("9231 FP1 1.6 · check reciprocal coefficient slots, poles, constant maps and inverse restrictions",()=>{
  for(const key of Object.keys(fp1RootsFractionalLabs) as FP1RootsFractionalModel[]){
    const lab=fp1RootsFractionalLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof fractionTrial>=fractionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1RootsReverse"){
        assert(p.kind==="bars");
        assert.deepEqual(p.values,j?[i,0,-1,0,2]:[i,0,-1,2]);
        assert(report.includes("Degree = "+(i?3+j:1+j)+"."));
      }else if(key==="fp1RootsReciprocalShift"){
        assert(p.kind==="rootMap");
        const z=j?[-2,1,1,4]:[-2,1,4];
        assert.deepEqual(p.images,z.map(x=>x===i?null:1/(x-i)));
        assert.equal(p.labels.filter(s=>s==="Undefined").length,i===1?1+j:i===4?1:0);
        const q=substituteRatio(fromRoots(z),i,1,1,0);
        assert.equal(q.findIndex(c=>c!==0),p.images.filter(x=>x===null).length);
      }else if(key==="fp1RootsFractionMap"){
        assert(p.kind==="rootMap");
        assert.equal(new Set(p.images).size,i===2*(1+j)?1:3);
        p.images.forEach((v,h)=>{
          assert(v!==null);
          if(v!==2)assert(Math.abs((i-(1+j)*v)/(v-2)-p.roots[h])<1e-12);
          else assert.equal(i,2*(1+j));
        });
      }else{
        assert(p.kind==="compare");
        const q=table.rows.map(r=>Number(r[2]));
        if(key==="fp1RootsDegreeLoss"){
          const h=j?-2:1;
          assert.equal(q[0],h*h-i*h+2);
          for(const y of [-2,0,2,4]){
            const a=h*y+1,b=y-1;
            assert.equal(valueAt(q,y),a*a-i*a*b+2*b*b);
          }
          assert.equal(p.match,!!j||i!==3);
        }else{
          assert.equal(q[0],2**(3+j)-1);
          assert.equal(valueAt(q,3),i**(3+j));
          assert.equal(+p.left[1],i**(3+j));
        }
      }
    }
  }
});
