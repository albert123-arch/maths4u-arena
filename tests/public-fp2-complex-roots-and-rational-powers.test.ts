import assert from "node:assert/strict";
import test from "node:test";
import {fp2ComplexRootsDeck as deck} from "../src/lib/public-fp2-complex-roots-and-rational-powers-deck";
import {branchTrial,fp2ComplexRootsLabs,type FP2ComplexRootsModel} from "../src/lib/public-fp2-complex-roots-and-rational-powers-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.2 · Complex roots and rational powers",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_roots",21,[
    3,"2,1/3","-1/2",2,1,7,2,64,1,4,5,"3,4",-1,2,"~z^2=W~ or ~z^2=-W~",
    "1/8","-1/3","5,1/4","1/2,-1/6","~0^{-1/3}~","0,5","0,-8","0,8","-7/8","1/3","3/8",
    "Halving a full turn gives a half-turn","3,1/2","3,1/16","0,2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"4/2","2/6")&&ok(18,"10/2","3/12")&&ok(24,"-14/16"));
  assert(!ok(3,"3/2")&&!ok(5,"7")&&!ok(11,"15")&&!ok(12,"4","3")&&!ok(17,"1/3"));
  assert(!ok(22,"0","8")&&!ok(23,"0","-8")&&!ok(29,"6","1/16")&&!ok(30,"0","-2"));
});
function multiply([a,b]:readonly number[],[c,d]:readonly number[]){return [a*c-b*d,b*c+a*d]}
function cube(z:readonly number[]){return multiply(multiply(z,z),z)}
test("9231 FP2 5.2 · verify root sets and both principal choices by repeated complex multiplication",()=>{
  for(const key of Object.keys(fp2ComplexRootsLabs) as FP2ComplexRootsModel[]){
    const lab=fp2ComplexRootsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof branchTrial>=branchTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key.endsWith("Principal")){
        const z=cube(start);
        same(multiply(result,result),z);
        same(trail[0],[-trail[1][0],-trail[1][1]]);
        if(j)assert(result[0]>-1e-9&&(Math.abs(result[0])>1e-9||result[1]>=0));
        else same(result,cube([Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)]));
      }else{
        const q=key.endsWith("Spacing")?i:key.endsWith("Fifths")?5:3;
        assert.equal(trail.length,q+1);same(trail[q],trail[0]);
        const rootIndex=key.endsWith("Spacing")?j:i%q;
        same(result,trail[rootIndex]);
        const target=key.endsWith("Inverse")?[j?-1/8:-8,0]:
          key.endsWith("Spacing")||j?[-1,0]:[0,1];
        const first=trail.slice(0,q);
        first.forEach((point,k)=>{
          let power=[1,0];for(let m=0;m<q;m++)power=multiply(power,point);
          same(power,target);
          for(const other of first.slice(k+1))assert(Math.hypot(point[0]-other[0],point[1]-other[1])>1e-4);
          const step=key.endsWith("Fifths")&&j?2:1;
          const chord=Math.hypot(point[0]-trail[k+1][0],point[1]-trail[k+1][1]);
          near(chord,2*Math.hypot(...point)*Math.sin(Math.PI*step/q));
        });
        if(key.endsWith("Inverse")&&j)same(multiply(result,start),[1,0]);
        if(key.endsWith("Fifths")&&j)same(result,multiply(start,start));
      }
    }
  }
});
