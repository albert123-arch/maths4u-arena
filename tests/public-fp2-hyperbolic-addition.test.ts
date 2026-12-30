import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicAdditionDeck as deck} from "../src/lib/public-fp2-hyperbolic-addition-deck";
import {additionTrial,fp2HyperbolicAdditionLabs,type FP2HyperbolicAdditionModel} from "../src/lib/public-fp2-hyperbolic-addition-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 1.4 · Addition, double-angle and related identities",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_addition",21,[
    "35/12","5/12","1/2","-4/3","~2\\sinh a\\cosh b~","37/12","13/12",4,2,8,"7/6","1/5","-1/5","5/9","1/4",
    "-40/9","89/9","20/29",11,"~\\tanh(x/2)~",2,-7,-3,9,6,2,4,"13/5","1/11",-2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"70/24")&&ok(14,"10/18")&&ok(29,"2/22"));
  assert(!ok(1,"5/12")&&!ok(4,"4/3")&&!ok(12,"1/7")&&!ok(20,"~\\coth(x/2)~")&&!ok(23,"3")&&!ok(30,"2"));
});

test("9231 FP2 1.4 · match signed terms with the translated curves, endpoint limits and cubics",()=>{
  for(const key of Object.keys(fp2HyperbolicAdditionLabs) as FP2HyperbolicAdditionModel[]){
    const lab=fp2HyperbolicAdditionLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof additionTrial>=additionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="rational");
      assert((p.xStep??1)>0&&(p.yStep??1)>0);
      const pieces=curvePieces(p,p.at);
      assert(pieces.length>0);
      const breaks=[...(p.poles??[]),...(p.holes??[]).map(([x])=>x),...(p.breaks??[])];
      for(const x of breaks)assert.equal(p.at(x),null);
      for(const part of pieces){
        assert(part.every(([x,y],h)=>Number.isFinite(x)&&Number.isFinite(y)&&(!h||part[h-1][0]<x)));
        assert(!breaks.some(x=>x>=part[0][0]&&x<=part.at(-1)![0]));
      }
      for(const [x,y] of p.points??[]){
        const v=p.at(x);assert(v!==null);
        assert(Math.abs(v-y)<1e-7||Math.abs((p.second?.(x)??NaN)-y)<1e-7);
      }
      const x=p.probe!,read=(t:string)=>{const [n,d=1]=t.split("/").map(Number);return n/d};
      const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,[key,i,j,a,b].join(","));
      const k=j?-1:1;
      if(key==="fp2AddTanh"){
        close(x,i/4);assert.equal(p.at(1),null);assert.equal(p.at(-1),null);
        for(const [input,top,bottom] of table.rows){
          const t=read(input),q=Math.tanh(Math.atanh(t)+k*Math.atanh(1/3));
          assert(read(bottom)>0);close(p.at(t)!,q);close(read(top)/read(bottom),q);
        }
      }else if(key==="fp2AddSinh"||key==="fp2AddCosh"){
        const f=key==="fp2AddSinh"?Math.sinh:Math.cosh;
        close(Math.exp(x),i<0?1/(1-i):1+i);
        for(const [z,a,b] of table.rows){
          const u=Math.log(read(z)),v=f(u+k*Math.LN2);
          close(p.at(u)!,v);close(read(a)+read(b),v);
        }
      }else{
        const m=key==="fp2AddDouble"?2:3;
        close(x,i/4);
        const u=Math.exp(x);
        close(p.at(x)!,(u**m+(j?1:-1)*u**(-m))/2);
        close(p.compare!(x)!,(u+(j?1:-1)/u)/2);
        for(const [,a,b] of table.rows)assert.equal(a,b);
      }
    }
  }
});
