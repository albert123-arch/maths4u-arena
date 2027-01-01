import assert from "node:assert/strict";
import test from "node:test";
import {s2AreaQuantilesDeck as deck} from "../src/lib/public-s2-percentiles-by-area-deck";
import {percentileTrial,s2AreaQuantilesLabs,type S2AreaQuantilesModel} from "../src/lib/public-s2-percentiles-by-area-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 3.3 · Medians and percentiles by area",()=>{
  checkAdvancedHour(deck,"s2","percentiles-by-area",21,[
    "~m^3=1/2~","9/16","1/2","1.414",11,"18/25","1/2","5/2",64,"1.857",92,"1/2",
    "3/4","1/2",90,"7/100","1/2,3/2","0.732","0.949","13/20","From 0 to 0.5","5/32",
    "3/8","0.326","0.674",10,"0.424",81,"3/5",4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0.5")&&ok(6,"0.72")&&ok(8,"2.5")&&ok(17,"0.5","1.5")&&ok(29,"0.6"));
  assert(!ok(4,"-1.414")&&!ok(9,"0.64")&&!ok(11,"8")&&!ok(17,"1.5","0.5"));
  assert(!ok(18,"1.732")&&!ok(24,"0.327")&&!ok(26,"9"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 3.3 · integrate both sides of each cut and bound every search step",()=>{
  for(const key of Object.keys(s2AreaQuantilesLabs) as S2AreaQuantilesModel[]){
    const lab=s2AreaQuantilesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=percentileTrial(key,settings);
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
      for(let h=0;h<=16;h++){
        const t=percentileTrial(key,[h,i,j,2]);
        close(integrate(t.value,t.from,t.to),1);
        close(integrate(t.value,t.from,t.cut),t.left);
        close(integrate(t.value,t.end,t.to),t.right);
        if(t.kind==="middle"){
          if(t.second!==undefined)close(integrate(t.value,t.from,t.second),.5);
          close(t.left+t.right,1);
        }else if(t.kind==="search"){
          assert(integrate(t.value,0,t.l)<=t.target);
          assert(integrate(t.value,0,t.r)>=t.target);
          close(t.r-t.l,2**-h);close(t.cut,(t.r+t.l)/2);
        }else{
          close(t.selected,t.target);close(integrate(t.value,...t.windows[0]),t.target);
          if(t.kind==="interval")close(t.left,t.right);
        }
      }
    }
  }

});
