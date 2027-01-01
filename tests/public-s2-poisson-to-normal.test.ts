import assert from "node:assert/strict";
import test from "node:test";
import {s2CountCorrectionDeck as deck} from "../src/lib/public-s2-poisson-to-normal-deck";
import {normalCountTrial,s2CountCorrectionLabs,type S2CountCorrectionModel} from "../src/lib/public-s2-poisson-to-normal-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 1.6 · Normal approximation to Poisson counts",()=>{
  checkAdvancedHour(deck,"s2","poisson-to-normal",21,[
    "~\\mathrm N(49,49)~","64,8",5,"4",27,"41.5","19/16","0.1420","0.0606",53,
    "19.5","-7/16","0.1469","0.4602","~X<69~","19.5,24.5","0.0797","0.6579","0.4349",1,
    "0.0668",75,27,"Only the normal estimate",121,74,"1/2",6,"0.1725","0.4262"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"83/2")&&ok(7,"1.1875")&&ok(12,"-0.4375")&&ok(27,"0.5"));
  assert(!ok(2,"64","64")&&!ok(8,"0.142")&&!ok(10,"52")&&!ok(16,"20","24"));
  assert(!ok(17,"0.0000")&&!ok(22,"74")&&!ok(23,"28")&&!ok(26,"75"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 1.6 · slide whole bars through corrected normal regions",()=>{
  for(const key of Object.keys(s2CountCorrectionLabs) as S2CountCorrectionModel[]){
    const lab=s2CountCorrectionLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=normalCountTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const t=normalCountTrial(key,[h,i,j,2]);
        close(t.sd*t.sd,t.mean);
        let mass=Math.exp(-t.mean),exact=0;
        const chosen:number[]=[];
        for(let k=0;k<=200;k++){
          const hit=t.kind==="shape"?(j?Math.abs(k-t.mean)<=t.sd:k<=t.mean):
            t.kind==="upper"?k>=t.k+j:t.kind==="lower"?k<=t.k-j:
            t.kind==="band"?k>=t.k&&k<=t.k+(j?0:4):k>=t.k;
          if(hit){chosen.push(k);exact+=mass}
          if(k>=t.start&&k<=t.end)close(t.bars[k-t.start],mass);
          mass*=t.mean/(k+1);
        }
        close(t.exact,exact);
        const first=chosen[0],last=chosen[chosen.length-1];
        assert.equal(t.low,first?first-.5:null);
        assert.equal(t.high,last<200?last+.5:null);
        const a=t.low===null?-9:(t.low-t.mean)/t.sd;
        const b=t.high===null?9:(t.high-t.mean)/t.sd;
        const width=(b-a)/800;
        let integral=0;
        for(let h=0;h<=800;h++){
          const z=a+h*width;
          integral+=(h===0||h===800?1:h%2?4:2)*Math.exp(-z*z/2);
        }
        assert(Math.abs(t.approx-integral*width/(3*Math.sqrt(2*Math.PI)))<2e-7);
      }
    }
  }
  for(const i of [0,1])for(const j of [0,1]){
    const candidates=Array.from({length:17},(_,h)=>normalCountTrial("s2CountCorrectionTrigger",[h,i,j,0]));
    const first=candidates.find(t=>t.approx<=t.limit)!;
    assert.equal(first.k,i?(j?75:78):(j?32:34));
  }
});
