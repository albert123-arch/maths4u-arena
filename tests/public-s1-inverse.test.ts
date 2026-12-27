import assert from "node:assert/strict";
import test from "node:test";
import {s1InverseDeck as deck} from "../src/lib/public-s1-inverse-deck";
import {s1InverseLabs,inverseTrial,type S1InverseModel} from "../src/lib/public-s1-inverse-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 S1 8.3 · choose the area and fit the standardisation to one or two observations",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_norm_inverse_normal",21,[
    .8,"-1.282","-0.674","~\\Phi^{-1}(0.95)~|~-\\Phi^{-1}(0.05)~",.9,
    70.256,38.63,90,[32.08,39.92],5.392,50,55,"~(53-m)/6=0.5~|~m=53-6(0.5)~",44,56,
    8,100,2,"The score at 54 is −1.2|The estimated spread is 10","3|6|12",
    8,40,[49,6],[50,64],65,11,"The larger value has the smaller score|The equations force a negative spread",
    109.74,9,[67.2,11]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4/5")&&ok(9,"39.92","32.08")&&ok(30,"336/5","11"));
  assert(!ok(1,"0.2")&&!ok(2,"1.282")&&!ok(3,"-0.6740")&&!ok(16,"-8")&&!ok(17,"10"));
  assert(!ok(20,"0","3","6","12")&&!ok(23,"6","49")&&!ok(24,"50","8")&&!ok(30,"67.2","121"));
});

test("Each inverse score cuts off the stated area under the standard normal density",()=>{
  function integral(z:number){
    const h=z/1000;
    let total=.5;
    for(let k=0;k<1000;k++)total+=h*Math.exp(-(((k+.5)*h)**2)/2)/Math.sqrt(2*Math.PI);
    return total;
  }
  for(let p=1;p<=19;p++){
    const middle=inverseTrial("s1MiddleBand",[p,2]);
    assert(Math.abs(2*integral(middle.z)-1-p/20)<3e-7);
    assert.deepEqual(middle.boundaries,[-middle.z,middle.z]);
    for(const side of [0,1]){
      const t=inverseTrial("s1Percentile",[p,side,2]);
      const q=integral(t.z);
      assert(Math.abs((side?1-q:q)-p/20)<3e-7);
      assert.equal(t.spans[0][side?0:1],t.z);
      for(let scale=1;scale<=5;scale++){
        const d=inverseTrial("s1RawCut",[p,scale,side,2]);
        assert(Math.abs((d.x-d.mean)/d.sd-t.z)<1e-10);
      }
    }
  }
});

test("Every fitted case has the right number of solutions and the first of two cuts stays fixed",()=>{
  for(const model of ["s1RecoverMean","s1RecoverSpread","s1TwoQuantiles"] as S1InverseModel[]){
    const [[,lo,hi],[,,cases]]=s1InverseLabs[model].fields;
    for(let index=1;index<=cases;index++){
      let matches=0;
      for(let step=lo;step<=hi;step++){
        const d=inverseTrial(model,[step,index,2]);
        assert(d.sd>0);
        const fits=d.target.map(({x,z})=>Math.abs((x-d.mean)/d.sd-z)<1e-10);
        if(d.pair){
          assert(fits[0]);
          const [a,b]=d.target;
          assert.equal(d.match,Math.abs((b.x-a.x)/(b.z-a.z)-step)<1e-10);
        }
        assert.equal(d.match,fits.every(Boolean));
        if(d.match)matches++;
      }
      assert.equal(matches,model==="s1RecoverSpread"&&index===6?hi-lo+1:1);
    }
  }
});
