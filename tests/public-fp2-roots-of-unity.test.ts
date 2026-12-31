import assert from "node:assert/strict";
import test from "node:test";
import {fp2UnityRootsDeck as deck} from "../src/lib/public-fp2-roots-of-unity-deck";
import {unityTrial,fp2UnityRootsLabs,type FP2UnityRootsModel} from "../src/lib/public-fp2-roots-of-unity-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.6 · Roots of unity and their applications",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_unity",21,[
    18,"-1/2,1",6,"1,2",2,5,12,5,9,6,0,9,"-1,-1",-1,"9/2",
    "1,6","0,1","~x^2+\\sqrt2 x+1~",0,7,"-1,-1","-1/4","-1,-1","3/4",-3,"1,-2,-1","1/8",5,-4,"5/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-2/4","2/2")&&ok(22,"-2/8")&&ok(27,"3/24")&&ok(30,"10/8"));
  assert(!ok(2,"-1/2","-1")&&!ok(7,"5")&&!ok(10,"18")&&!ok(12,"0")&&!ok(15,"9"));
  assert(!ok(16,"6","1")&&!ok(20,"0")&&!ok(26,"1","-1","-2")&&!ok(29,"-1"));
});

test("9231 FP2 5.6 · verify every orbit, vector addition, reflection and real projection",()=>{
  for(const key of Object.keys(fp2UnityRootsLabs) as FP2UnityRootsModel[]){
    const lab=fp2UnityRootsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof unityTrial>=unityTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const unit=(k:number,n:number)=>[Math.cos(2*Math.PI*k/n),Math.sin(2*Math.PI*k/n)];
      if(key.endsWith("Polygon")||key.endsWith("Orbit")){
        const walk=key.endsWith("Orbit"),n=walk?12:7+j,h=walk?2+j:1;
        same(start,[1,0]);same(result,unit(i*h,n));assert.equal(trail.length,(walk?i:n)+1);
        trail.forEach((z,k)=>same(z,unit(k*h,n)));
      }else if(key.endsWith("Sum")){
        const n=5+j;
        same(start,unit(i,n));same(result,[i%n===0?n:0,0]);assert.equal(trail.length,n+1);
        same(trail[0],[0,0]);same(trail[n],result);
        for(let k=0;k<n;k++)same([trail[k+1][0]-trail[k][0],trail[k+1][1]-trail[k][1]],unit(i*k,n));
      }else if(key.endsWith("Pair")){
        same(start,unit(i,7+j));same(result,[start[0],-start[1]]);
        near(start[0]*result[0]-start[1]*result[1],1);
        same(trail[0],start);same(trail[1],result);
      }else{
        same(start,unit(i,5*(j+1)));same(result,[2*start[0],0]);
        const u=result[0];
        near(u**2+(j&&i%2?-1:1)*u-1,0);
        same(trail[1],start);same(trail[2],result);
      }
    }
  }
});
