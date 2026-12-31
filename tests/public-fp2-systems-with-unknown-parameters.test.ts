import assert from "node:assert/strict";
import test from "node:test";
import {fp2ParameterSystemsDeck as deck} from "../src/lib/public-fp2-systems-with-unknown-parameters-deck";
import {parameterTrial,fp2ParameterSystemsLabs,type FP2ParameterSystemsModel} from "../src/lib/public-fp2-systems-with-unknown-parameters-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {dot,type V} from "../src/lib/public-p3-space";
import katex from "katex";


test("9231 FP2 2.3 · Systems with unknown parameters",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_parameters",21,[
    5,"3/2,3/2,1/2",0,"-1,1,1",0,-1,5,"3/2,-1/2,3/2","~k=0,\\ b=2~",2,
    "-1,1","-2,3,1",2,-1,"1/3,1/3,1",4,2,0,"2,0,-1","A line",
    -1,"All real values",1,1,"1/2",0,"-1,4",3,"1,1,0","A plane"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6/4","9/6","2/4")&&ok(15,"2/6","3/9","12/12"));
  assert(!ok(1,"-5")&&!ok(8,"3/2","1/2","3/2")&&!ok(11,"1","-1")&&!ok(14,"1"));
  assert(!ok(17,"1")&&!ok(24,"0")&&!ok(27,"4","-1")&&!ok(29,"1","1","1"));
});

function rank(input:number[][]){
  const a=input.map(r=>r.slice());
  let pivots=0;
  for(let c=0;c<a[0].length;c++){
    const j=a.findIndex((r,h)=>h>=pivots&&Math.abs(r[c])>1e-8);
    if(j<0)continue;
    [a[pivots],a[j]]=[a[j],a[pivots]];
    const row=a[pivots++];
    for(let h=pivots;h<a.length;h++){
      const r=a[h],f=r[c]/row[c];
      for(let l=c;l<r.length;l++)r[l]-=f*row[l];
    }
  }
  return pivots;
}

test("9231 FP2 2.3 · check every exceptional value, including the double zero, against exact row ranks",()=>{
  for(const key of Object.keys(fp2ParameterSystemsLabs) as FP2ParameterSystemsModel[]){
    const lab=fp2ParameterSystemsLabs[key];
    for(let k=-2;k<=2;k++)for(let h=0;h<=1;h++){
      const t=parameterTrial(key,[0,k,h,2]),{scene,system:{rows,rhs},marker}=t;
      const r=rank(rows),aug=rank(rows.map((row,i)=>[...row,rhs[i]]));
      assert.equal(t.kind,r<aug?"none":r===3?"point":r===2?"line":"plane");
      assert.equal(t.det!==0,r===3);
      assert.equal(Boolean(marker),r===aug);
      const on=(p:V,i:number)=>Math.abs(dot(rows[i],p)-rhs[i])<1e-7;
      if(marker)assert(rows.every((_,i)=>on(marker,i)));
      assert(scene.faces?.length);
      for(let i=0;i<3;i++)assert(scene.faces.some(f=>f.every(p=>on(p,i))));
      for(const [a,b,type] of scene.segments){
        assert([...a,...b].every(Number.isFinite));
        if(type==="line")assert(rows.filter((_,i)=>on(a,i)&&on(b,i)).length>=2);
      }
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(let turn=0;turn<=12;turn++){
        assert.equal(lab.result([turn,k,h,2]),t.report);
        assert.deepEqual(parameterTrial(key,[turn,k,h,0]).scene,scene);
      }
      const expected=key.endsWith("Pivot")?k:key.endsWith("Target")?-k:key.endsWith("Roots")?1-k*k:
        key.endsWith("Double")?(k-1)**2:k+1;
      assert(t.det===expected);
      if(expected===0){
        const compatible=key.endsWith("Roots")?k===1-2*h:!h;
        assert.equal(t.kind,!compatible?"none":key.endsWith("Double")?"plane":"line");
      }
      if(expected&&key.endsWith("Cancel"))assert(marker&&Math.abs(marker[2]-(k*k+h-1)/(k+1))<1e-9);
    }
  }
});
