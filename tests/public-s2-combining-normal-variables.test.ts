import assert from "node:assert/strict";
import test from "node:test";
import {s2NormalMixDeck as deck} from "../src/lib/public-s2-combining-normal-variables-deck";
import {mixTrial,s2NormalMixLabs,type S2NormalMixModel} from "../src/lib/public-s2-combining-normal-variables-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 2.3 · Combining normal variables",()=>{
  checkAdvancedHour(deck,"s2","combining-normal-variables",21,[
    "10,16","~X<5~","0.6915",0,"9,3","95,5","0.8849","34,73","0.6827","Independence",
    "0.1587","0.2743","1/2","0.5763","3,25","36,36","0.0668","0.3085","0.0228",16,
    "15.59","26.21",54,12,"9.80",16,"56.63","-1,81","0.3446","0.9332"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(13,"0.5")&&ok(25,"9.80")&&ok(5,"9","3"));
  assert(!ok(8,"34","41")&&!ok(11,"0.8413")&&!ok(17,"0.3085")&&!ok(23,"53"));
  assert(!ok(25,"9.8")&&!ok(28,"-1","-27"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 2.3 · check shaded regions and both ways to combine normal observations",()=>{
  for(const key of Object.keys(s2NormalMixLabs) as S2NormalMixModel[]){
    const lab=s2NormalMixLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=mixTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const integrate=(a:number,b:number)=>{
    const step=(b-a)/1200;
    let total=0;
    for(let k=0;k<=1200;k++){
      const z=a+k*step;
      total+=(k===0||k===1200?1:k%2?4:2)*Math.exp(-z*z/2);
    }
    return total*step/(3*Math.sqrt(2*Math.PI));
  };
      for(let h=0;h<=16;h++){
        const t=mixTrial(key,[h,i,j,2]);
        const a=t.low===undefined?-9:(t.low-t.mean)/t.sd;
        const b=t.high===undefined?9:(t.high-t.mean)/t.sd;
        assert(Math.abs(integrate(a,b)-t.probability)<2e-7);
        close(t.sd**2,t.variance);
        if(t.kind==="map"){
          close(10+t.a*(t.reverse-6),t.cut);
          const z=(t.reverse-6)/2;
          assert(Math.abs(t.probability-(i?integrate(-9,z):integrate(z,9)))<2e-7);
        }else if(t.kind==="sum"){
          close(t.mean,i?34:22);close(t.variance,i?73:25);
          if(j)close(t.high!-t.low!,10);
        }else if(t.kind==="gap"){
          close(t.mean,i?0:3);close(t.sd,5);
          if(h===8&&i)close(t.probability,.5);
        }else if(t.kind==="batch"){
          close(a,(j?1:.5)*(i?1:Math.sqrt(h+1)));
        }else{
          close(t.probability,t.target);
          assert.equal(t.low!==undefined,Boolean(j));
        }
      }
    }
  }

});
