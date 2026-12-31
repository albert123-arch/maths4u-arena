import assert from "node:assert/strict";
import test from "node:test";
import {fp2MultipleAnglesDeck as deck} from "../src/lib/public-fp2-multiple-angle-identities-deck";
import {angleTrial,fp2MultipleAnglesLabs,type FP2MultipleAnglesModel} from "../src/lib/public-fp2-multiple-angle-identities-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.3 · Multiple-angle identities",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_angles",21,[
    -1,-10,-20,4,"1,0","4,-3",-20,"-22/27","8,-8,1",64,"3,-4","-23/27","1/2",-64,8,
    "4,-8",-1,"~\\pi/2~","6,-32,32","-336/625",-3,"1/6","~(u^3-3u)/(3u^2-1)~","2/11","-10,-10,5","-38/41",0,-28,"241/243","13/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"-44/54")&&ok(20,"-672/1250")&&ok(25,"-20/2","-10","5"));
  assert(!ok(1,"1")&&!ok(4,"3")&&!ok(6,"-3","4")&&!ok(14,"64")&&!ok(19,"6","32","32"));
  assert(!ok(20,"336/625")&&!ok(22,"1/2")&&!ok(24,"11/2")&&!ok(30,"9/13"));
});

test("9231 FP2 5.3 · rebuild the powers by repeated multiplication, compare both components and detect singular ratios",()=>{
  for(const key of Object.keys(fp2MultipleAnglesLabs) as FP2MultipleAnglesModel[]){
    const lab=fp2MultipleAnglesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof angleTrial>=angleTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const [a,b]=p.start,[x,y]=p.result;
      const near=(u:number,v:number,tol=1e-8)=>assert(Math.abs(u-v)<tol,[key,i,j,u,v].join(","));
      const n=key.endsWith("Expand")?i:key.endsWith("Reflect")?4:key.endsWith("Ratio")?3:j?5:3;
      const t=key.endsWith("Expand")?Math.PI/(j?4:6):key.endsWith("Reflect")&&j?Math.PI-i*Math.PI/12:i*Math.PI/12;
      near(Math.cos(t),a);near(Math.sin(t),b);
      let c=1,s=0;
      for(let k=0;k<n;k++)[c,s]=[c*a-s*b,c*b+s*a];
      near(c,x);near(s,y);near(x*x+y*y,1);
      assert.equal(table.rows.length,3);
      for(const [k,[,u,v]] of table.rows.entries()){
        near(Number(u),k?c:a,.000051);near(Number(v),k?s:b,.000051);
      }
      if(key.endsWith("Ratio")){
        const output=(a:number,b:number)=>Math.abs(j?b:a)<1e-8?"No ratio":String(Number((j?a/b:b/a).toFixed(4)));
        assert(report.includes("input "+output(a,b)+". At output "+output(c,s)+"."),report);
      }
      if(key.endsWith("Reflect"))near(y,4*b*a*(1-2*b*b));
      for(const [u,v] of p.trail){assert(Math.abs(u)<1e-8||Math.abs(u-x)<1e-8);assert(Math.abs(v)<1e-8||Math.abs(v-y)<1e-8);}
    }
  }
});
