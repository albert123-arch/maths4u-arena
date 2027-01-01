import assert from "node:assert/strict";
import test from "node:test";
import {s2DensityIntervalDeck as deck} from "../src/lib/public-s2-density-intervals-deck";
import {intervalTrial,s2DensityIntervalLabs,type S2DensityIntervalModel} from "../src/lib/public-s2-density-intervals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 3.2 · Probabilities over intervals",()=>{
  checkAdvancedHour(deck,"s2","density-intervals",21,[
    0,"3/8","1/16",0,"-2,3/2","1/2","7/8","7/64","3/4","1/2","3/10","5/32",
    "1/4","1/2","7/8","15/16","7/12","1/5","7/8","B is a single exact value",
    "1/16","3/8","27/64","31/256",18,"27/64",1,"1/4","1/4","81/256"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"0.375")&&ok(5,"-2","1.5")&&ok(9,"0.75")&&ok(17,"14/24"));
  assert(!ok(2,"0.5")&&!ok(5,"-5","1.5")&&!ok(17,"7/16")&&!ok(24,"1/256"));
  assert(!ok(27,"-1")&&!ok(29,"1/16")&&!ok(30,"9/16"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 3.2 · integrate clipped and conditional areas and enumerate repeated outcomes",()=>{
  for(const key of Object.keys(s2DensityIntervalLabs) as S2DensityIntervalModel[]){
    const lab=s2DensityIntervalLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=intervalTrial(key,settings);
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
        const t=intervalTrial(key,[h,i,j,2]);
        close(integrate(t.value,0,2),1);
        assert(t.left>=0&&t.left<=t.right&&t.right<=2);
        close(t.area,integrate(t.value,t.left,t.right));
        const shaded=t.windows.map(([a,b])=>integrate(t.value,a,b));
        if(t.kind==="given"){
          close(t.denominator,shaded[0]+shaded[1]);close(t.result,shaded[j]/t.denominator);
        }else if(t.kind==="repeat"){
          let p=0;
          for(let mask=0;mask<2**t.m;mask++){
            let successes=0,weight=1;
            for(let r=0;r<t.m;r++){
              const below=Boolean(mask&(1<<r));
              successes+=Number(below);
              weight*=below?shaded[0]:1-shaded[0];
            }
            if(successes===(i?1:t.m))p+=weight;
          }
          close(t.result,p);
        }else{
          close(t.result,shaded.reduce((x,y)=>x+y,0));
          if(t.kind==="clip"&&(t.cut>=2||t.cut+(j?1:.5)<=0))close(t.result,0);
        }
      }
    }
  }

});
