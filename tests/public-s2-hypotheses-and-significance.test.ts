import assert from "node:assert/strict";
import test from "node:test";
import {s2HypothesesDeck as deck} from "../src/lib/public-s2-hypotheses-and-significance-deck";
import {hypothesisTrial,s2HypothesesLabs,type S2HypothesesModel} from "../src/lib/public-s2-hypotheses-and-significance-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.1 · Hypotheses, tails and significance",()=>{
  checkAdvancedHour(deck,"s2","hypotheses-and-significance",21,[
    "The population mean fill","~p>0.08~","~\\lambda\\ne5~",6,"7/10","Upper-tailed","Lower tail",2,
    "No, the score points towards an increase","The data were used to choose the direction","1/100","1/40","9/10","1.645",
    "The chance of rejecting the null when it is true","0.0668","0.0668","0.0357",1,"Only 0.05","-12/5",
    "There is evidence that the mean exceeds 40 seconds","There is insufficient evidence of an increase","0.0179",
    "The average of the 25 readings","212/5","0.0082","3/5","1/200","There is insufficient evidence of a change"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"0.7")&&ok(21,"-2.4")&&ok(29,"0.005"));
  assert(!ok(5,"0.78")&&!ok(12,"0.05")&&!ok(18,"0.0179"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.1 · verify claim cards and compare normal tail areas with rejection rules",()=>{
  for(const key of Object.keys(s2HypothesesLabs) as S2HypothesesModel[]){
    const lab=s2HypothesesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=hypothesisTrial(key,settings);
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
      for(let h=0;h<=16;h++){
        const t=hypothesisTrial(key,[h,i,j,2]);
        const two=t.tail==="two";
        near(integrate(t.cut,10),t.alpha/(two?2:1));
        const p=two?2*integrate(Math.abs(t.score),10):
          t.tail==="upper"?integrate(t.score,10):integrate(-10,t.score);
        near(t.p,p);
        assert.equal(t.reject,p<=t.alpha);
        if(t.kind==="claim"){
          assert(t.h0.includes(" = "));assert(t.h1.includes(two?" ≠ ":t.tail==="upper"?" > ":" < "));
        }
        if(t.kind==="level")close(t.alpha,(h+1)/100);
        if(t.kind==="context")assert.equal(t.reject,t.status.startsWith("Evidence"));
        assert.equal(t.reject,two?Math.abs(t.score)>=t.cut:t.tail==="upper"?t.score>=t.cut:t.score<=-t.cut);
      }
    }
  }

});
