import assert from "node:assert/strict";
import test from "node:test";
import {s2PoissonTotalsDeck as deck} from "../src/lib/public-s2-adding-poisson-counts-deck";
import {poolTrial,s2PoissonTotalsLabs,type S2PoissonTotalsModel} from "../src/lib/public-s2-adding-poisson-counts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 2.4 · Adding independent Poisson counts",()=>{
  checkAdvancedHour(deck,"s2","adding-poisson-counts",21,[
    "4,4","0.2240","0.1736","0.8753","23/4","7/2","0.0067","0.9179",45,"7/2",
    5,"3/8","16/81","3/4","31/32",0,"0.1494","5,9","0.2030","It can take negative values",
    "0.1465",3,6,"0.0009",16,"3/2","0.2231","5/2","4/9",7
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"5.75")&&ok(12,"0.375")&&ok(14,"0.75")&&ok(26,"1.5")&&ok(29,"8/18"));
  assert(!ok(2,"0.224")&&!ok(11,"4")&&!ok(18,"5","5")&&!ok(19,"0.203"));
  assert(!ok(22,"4")&&!ok(23,"4")&&!ok(27,"0.0183")&&!ok(30,"5"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 2.4 · verify every conditional split and repeated-source probability",()=>{
  for(const key of Object.keys(s2PoissonTotalsLabs) as S2PoissonTotalsModel[]){
    const lab=s2PoissonTotalsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=poolTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const fact=(r:number)=>Array.from({length:r},(_,h)=>h+1).reduce((a,b)=>a*b,1);
      const mass=(m:number,r:number)=>Math.exp(-m)*m**r/fact(r);
      for(let h=0;h<=16;h++){
        const t=poolTrial(key,[h,i,j,2]);
        if(t.kind==="given"){
          const p=t.A/(t.A+t.B);
          close(t.bars.reduce((s,v)=>s+v,0),1);
          for(const [r,v] of t.bars.entries()){
            close(v,fact(t.k)/fact(r)/fact(t.k-r)*p**r*(1-p)**(t.k-r));
          }
        }else{
          for(const [r,v] of t.bars.entries()){
            let expected=0;
            if(t.kind==="double"&&!i){
              for(let c=0;2*c<=r;c++)expected+=mass(t.A,c)*mass(t.B,r-2*c);
            }else if(t.kind==="overlap"){
              const mult=j?1:2;
              for(let c=0;mult*c<=r;c++)for(let l=0;l<=r-mult*c;l++){
                expected+=mass(t.shared,c)*mass(t.A-t.shared,l)*mass(t.B-t.shared,r-l-mult*c);
              }
            }else{
              const m=t.kind==="double"?2*t.A:t.A;
              for(let a=0;a<=r;a++)expected+=mass(m,a)*mass(t.B,r-a);
            }
            close(v,expected);
            if(t.compare)close(t.compare[r],mass(t.mean,r));
          }
          if(t.kind==="duration")close(t.mean,(i?4:2)/2+(j?6:3)*t.minutes/60);
          if(t.kind==="overlap")close(t.variance,t.A+t.B+(j?-t.shared:2*t.shared));
          if(t.kind==="double")close(t.variance,(i?2:4)*t.A+t.B);
        }
        close(t.probability,t.selected.reduce((s,k)=>s+t.bars[k],0));
      }
    }
  }

});
