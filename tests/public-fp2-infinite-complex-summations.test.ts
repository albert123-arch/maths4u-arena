import assert from "node:assert/strict";
import test from "node:test";
import {fp2InfiniteComplexSumsDeck as deck} from "../src/lib/public-fp2-infinite-complex-summations-deck";
import {infiniteTrial,fp2InfiniteComplexSumsLabs,type FP2InfiniteComplexSumsModel} from "../src/lib/public-fp2-infinite-complex-summations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.8 · Infinite complex summations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_infinite",21,[
    "5/6","Its terms all have modulus one",5,3,"0,2/5","9/10,3/10","4/5,-2/5","3/4,1","1/3","6/5,-8/5",
    "-1/10,3/10","-1/2,0","4/5","3/10","-2/5,-1/5","3/4","-7/10","~1/2~","3/4","3/5,-1/5",
    "0,1/32","81/256","5/8",7,"1/2","1/20","1/5",1,"-1/2,-1/2","4/5,25/41"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"10/12")&&ok(7,"8/10","-4/10")&&ok(30,"8/10","50/82"));
  assert(!ok(3,"9")&&!ok(10,"6/5","8/5")&&!ok(11,"9/10","3/10")&&!ok(19,"4/3"));
  assert(!ok(21,"0","-1/32")&&!ok(24,"6")&&!ok(26,"1/16")&&!ok(28,"0"));
});

test("9231 FP2 5.8 · verify the geometric remainder, limit locus and every partial sum",()=>{
  for(const key of Object.keys(fp2InfiniteComplexSumsLabs) as FP2InfiniteComplexSumsModel[]){
    const lab=fp2InfiniteComplexSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof infiniteTrial>=infiniteTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="argandPlot");
      const {start,result,extent,trail,rings}=p;
      const near=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,[key,i,j,x,y].join(","));
      const same=([x,y]:readonly number[],[a,b]:readonly number[])=>{near(x,a);near(y,b)};
      for(const z of [start,result,...trail])assert(Math.hypot(...z)<=extent+1e-8);
      assert(rings.every(r=>r>=0&&r<=extent));
      for(const [k,z] of [start,result].entries()){
        const row=table.rows[k];near(+row[1],Math.hypot(...z),.000051);
        if(Math.hypot(...z)<1e-12)assert.equal(row[2],"No angle");
        else{
          const theta=Number(row[2])*Math.PI;
          const m=Math.hypot(...z);
          near(z[0]/m,Math.cos(theta),.00016);near(z[1]/m,Math.sin(theta),.00016);
          assert(+row[2]>=-1&&+row[2]<=1);
          if(z[0]<0&&Math.abs(z[1])<1e-12)near(+row[2],1);
        }
      }
      if(key.endsWith("Parameter")){
        const a=(j?-1:1)*i/10,[x,y]=result;
        near(x+a*y,1);near(y-a*x,0);same(start,[25/34,15/34]);
        same(trail[9+(j?-i:i)],result);assert.equal(trail.length,19);
        for(const [u,v] of trail)near(u*u+v*v,u);
        continue;
      }
      const cycle=key.endsWith("Test"),shift=key.endsWith("Shift"),tail=key.endsWith("Tail");
      const u=shift?.5:0,v=cycle?(j?1:.75):tail?(j?.75:.5):shift?.5:(j?-.5:.5);
      const [f,g]=shift?(j?[0,.5]:[.5,.5]):tail?[1,-v]:[1,0];
      if(cycle)same(start,[u,v]);
      else same([(1-u)*start[0]+v*start[1],(1-u)*start[1]-v*start[0]],[f,g]);
      same(result,trail[i]);same(trail[0],[0,0]);assert.equal(trail.length,i+1);
      for(let k=0;k<i;k++){
        const h=k*Math.atan2(v,u),r=Math.hypot(u,v)**k;
        const step=[trail[k+1][0]-trail[k][0],trail[k+1][1]-trail[k][1]];
        same(step,[r*(f*Math.cos(h)-g*Math.sin(h)),r*(g*Math.cos(h)+f*Math.sin(h))]);
        if(!cycle)near(Math.hypot(trail[k][0]-start[0],trail[k][1]-start[1]),Math.hypot(...start)*r);
      }
      if(tail)near(Math.hypot(result[0]-1,result[1]),v**i);
      if(cycle&&j&&i%4===0)same(result,[0,0]);
    }
  }
});
