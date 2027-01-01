import assert from "node:assert/strict";
import test from "node:test";
import {s2DensityAreaDeck as deck} from "../src/lib/public-s2-probability-density-and-total-area-deck";
import {densityTrial,s2DensityAreaLabs,type S2DensityAreaModel} from "../src/lib/public-s2-probability-density-and-total-area-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 3.1 · Probability density and total area",()=>{
  checkAdvancedHour(deck,"s2","probability-density-and-total-area",21,[
    "The time until a bus arrives",0,2,"1/2","Per kilogram","1/4","1/2","2/5","5/4","1/120",
    2,"3/8","1/4","3/4","2/15","It is negative near zero",1,"-1/2,1/2",-1,"~2-2x~",
    3,2,2,"1/2",2,"5,2/25",2,"1/8","3/4",3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"0.4")&&ok(12,"0.375")&&ok(18,"-0.5","0.5")&&ok(26,"5","0.08"));
  assert(!ok(2,"0.4")&&!ok(7,"1.5")&&!ok(18,"0.5","-0.5")&&!ok(25,"4")&&!ok(30,"-3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 3.1 · measure candidate areas and check signs at the boundaries",()=>{
  for(const key of Object.keys(s2DensityAreaLabs) as S2DensityAreaModel[]){
    const lab=s2DensityAreaLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=densityTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const integrate=(f:(x:number)=>number,a:number,b:number)=>{
        const step=(b-a)/400;
        let area=0;
        for(let h=0;h<=400;h++){
          area+=(h===0||h===400?1:h%2?4:2)*f(a+h*step);
        }
        return area*step/3;
      };
      let accepted=0;
      for(let h=0;h<=16;h++){
        const t=densityTrial(key,[h,i,j,2]);
        close(integrate(t.value,t.from,t.to),t.area);
        const positive=Array.from({length:51},(_,r)=>t.value(t.from+t.width*r/50)).every(v=>v>=-1e-10);
        assert.equal(t.nonnegative,positive);
        assert.equal(t.valid,positive&&Math.abs(t.area-1)<1e-10);
        if(t.valid)accepted++;
        if(t.kind==="tilt")assert.equal(t.valid,Math.abs(t.slope)<=1);
        if(t.kind==="uniform"||t.kind==="rectangle"){
          close(integrate(t.value,...t.windows[0]),t.area/(j?2:1));
        }
        if(t.kind==="end"&&t.valid)close(t.to,j?3:2);
      }
      assert.equal(accepted,key.endsWith("Height")?17:key.endsWith("Sign")?9:1);
    }
  }

});
