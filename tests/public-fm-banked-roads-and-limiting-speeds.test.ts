import assert from "node:assert/strict";
import test from "node:test";
import {fmBankedDeck as deck} from "../src/lib/public-fm-banked-roads-and-limiting-speeds-deck";
import {bankTrial,fmBankedLabs,type FMBankedModel} from "../src/lib/public-fm-banked-roads-and-limiting-speeds-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.4 · Banked roads and limiting speeds",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_banked",21,[
    "Inwards and up","1/2",300,20,36,"Up the bank",-4,"28,4",44,"6/17",
    "No, uphill friction is insufficient","8/19",0,20,"3/4","One minus the product of coefficient and gradient","5/3","Every non-negative q","1/2",3,
    "1/3,13/9","2/11,2",20,"5/2","1/3","8/19","3/2",-8,"9/20","3/11,7/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"0.5")&&ok(8,"28","4")&&ok(21,"2/6","26/18")&&ok(29,"0.45"));
  assert(!ok(3,"30")&&!ok(7,"4")&&!ok(13,"-1")&&!ok(21,"13/9","1/3"));
  assert(!ok(26,"6/17")&&!ok(28,"8")&&!ok(30,"7/9","3/11"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.4 · resolve road contact at both slip boundaries including a missing upper limit",()=>{
  for(const key of Object.keys(fmBankedLabs) as FMBankedModel[]){
    const lab=fmBankedLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=bankTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const {N,F,c,s,m,v,r,t,q,mu,lower,upper}=d;
      close(N*c-F*s,10*m);close(N*s+F*c,m*v**2/r);
      close(d.design**2,10*r*t);assert(N>0);
      assert.equal(d.status!=="Cannot hold",q>=lower-1e-8&&(upper===null||q<=upper+1e-8));
      assert.equal(d.direction,Math.abs(q-t)<1e-8?"Zero":q>t?"Down bank":"Up bank");
      if(lower>0)close(t-lower,mu*(1+lower*t));else assert(t<=mu);
      if(upper===null){
        assert(t*mu>=1&&d.max===null);
        assert(1e6-t<=mu*(1+1e6*t));
      }else{
        close(upper-t,mu*(1+upper*t));close(d.max!**2,10*r*upper);
      }
      close(d.min**2,10*r*lower);
    }
  }

});
