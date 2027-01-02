import assert from "node:assert/strict";
import test from "node:test";
import {s2ErrorProbabilitiesDeck as deck} from "../src/lib/public-s2-error-probabilities-and-power-deck";
import {errorProbabilityTrial,s2ErrorProbabilitiesLabs,type S2ErrorProbabilitiesModel} from "../src/lib/public-s2-error-probabilities-and-power-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.8 · Error probabilities and power",()=>{
  checkAdvancedHour(deck,"s2","error-probabilities-and-power",21,[
    54,2,-1,"0.3085","0.1587","~46<\\bar X<54~","0.0455","-7/2,1/2","0.6912",47,
    5,"0.0143","1255/2048","0.3348","Reject through five",7,"0.0214","0.7291","0.4530","~P_{\\!10}(X\\le14)~",
    "5/2","10329/200","16/25","0.3613","0.0877","It rises","0.6279","1/2","0.3872","0.3328"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"-3.5","0.5")&&ok(22,"51.645")&&ok(23,"0.64"));
  assert(!ok(3,"2")&&!ok(8,"0.5","-3.5")&&!ok(24,"0.3612")&&!ok(29,"0.6128"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.8 · integrate both sampling curves and sum both exact count models",()=>{
  for(const key of Object.keys(s2ErrorProbabilitiesLabs) as S2ErrorProbabilitiesModel[]){
    const lab=s2ErrorProbabilitiesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=errorProbabilityTrial(key,settings);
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
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<3e-7,a+" differs from "+b);

      let miss=1;
      for(let h=0;h<=16;h++){
        const t=errorProbabilityTrial(key,[h,i,j,2]);
        if("bars" in t){
          const rejects=(k:number)=>t.kind==="seeds"?k<=5+i:k>=9-i;
          const sum=(bars:number[],event:boolean)=>bars.reduce((s,p,k)=>s+(rejects(k)===event?p:0),0);
          close(t.alpha,sum(t.reference,true));close(t.beta,sum(t.alternative,false));
          close(sum(t.bars,!t.accept),j?t.alpha:t.beta);
          for(const [bars,p] of [[t.reference,t.base],[t.alternative,t.trueValue]] as const){
            close(bars.reduce((a,b)=>a+b,0),1);
            close(bars.reduce((a,b,k)=>a+k*b,0),t.kind==="seeds"?12*p:p);
          }
        }else{
          const middle=(m:number)=>integrate(Math.max(-10,(t.low-m)/t.se),Math.min(10,(t.high-m)/t.se));
          near(middle(t.base),1-t.alpha);near(middle(t.trueValue),t.beta);
          close(t.se*Math.sqrt(t.total),10);
          close(t.centre,t.showNull?t.base:t.trueValue);
          if(t.kind==="size"){
            near(t.alpha,i?.01:.05);assert(t.beta<miss);miss=t.beta;
            assert.equal(t.detect,!!j);
          }
        }
      }
    }
  }

});
