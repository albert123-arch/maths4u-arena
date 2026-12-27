import assert from "node:assert/strict";
import test from "node:test";
import {p1ApConditionsDeck as deck} from "../src/lib/public-p1-ap-conditions-deck";
import {apCondition,p1ApConditionsLabs,type P1ApConditionsModel} from "../src/lib/public-p1-ap-conditions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 6.3 · constant branches, restricted angles, term indices and unequal lengths",()=>{
  checkAdvancedHour(deck,"p1","orig_series_trig_arithmetic",21,[
    3,[5,-8],[3,15],4,"Every real x gives an AP.|The AP is constant when x equals 4.|The AP decreases when x is less than 4.",
    [0,3],-2,[0,-3],-4,0,[30,150],"Every real angle","1/4,3/4,5/4,7/4",[0,30,150,180],315,
    [8,38],10,9,"Every positive integer",0,[9,180],4,11,[5,130],6,11,3,7,[120,240],5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(6,"3","0")&&ok(13,"7/4","1/4","3/4","5/4")&&ok(14,"180","0","150","30"));
  assert(!ok(2,"-8","5")&&!ok(3,"3","16")&&!ok(6,"3")&&!ok(7,"4")&&!ok(8,"3","0"));
  assert(!ok(11,"30")&&!ok(14,"30","150")&&!ok(15,"135")&&!ok(16,"38","8")&&!ok(18,"17"));
  assert(!ok(20,"20/3")&&!ok(21,"5","20")&&!ok(24,"10","130")&&!ok(25,"7")&&!ok(26,"10")&&!ok(30,"-18"));
});

test("Check all term gaps, residuals, interval samples and both linked APs by direct enumeration",()=>{
  const near=(u:number,v:number)=>Math.abs(u-v)<1e-8;
  for(const model of Object.keys(p1ApConditionsLabs) as P1ApConditionsModel[]){
    const {fields,result}=p1ApConditionsLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=apCondition(model,v);
      assert.equal(t.report,result(v));
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.linked){
        const block=(a:number,d:number,m:number)=>{
          let x=a,s=0;
          for(let i=1;i<=m;i++){s+=x;if(i===m)return t.sum?s:x;x+=d}
          throw Error("Non-positive index");
        };
        const m=c===0?n:c===1?n+1:t.index?2*n-1:2*n;
        assert.equal(t.now.m,m);
        assert.equal(t.now.left,block(t.a,t.d,n));assert.equal(t.now.right,block(t.b,t.e,m));
        assert.equal(t.now.match,t.now.left===t.now.right);
        assert.deepEqual(t.lines[n-1],t.now);
      }else{
        assert.deepEqual(t.plot[n-l],t.trial);
        const [a,b,z,w]=t.trial.values;
        const valid=near(2*b,a+z)&&(w===undefined||near(2*z,b+w));
        assert.equal(t.trial.arithmetic,valid);
        assert.equal(t.hits.includes(n),valid&&(!t.root||!c||(c===1?b!==a:b>a)));
        if(t.root){
          const expected=[n*(n-3),(n-4)*(n+2),n*(n-3),(n-2)**2,(n-1)**2+2];
          assert(t.trial.error===expected[k-1]);
        }
        if(t.angle){
          const expected=[[2,10],Array.from({length:24},(_,i)=>i),[3,9,15,21],[0,2,10,12],[8,16],[9,21]];
          assert.deepEqual(t.hits,expected[k-1]);
        }
      }
    }
  }
});
