import assert from "node:assert/strict";
import test from "node:test";
import {p1TimeRatesDeck as deck} from "../src/lib/public-p1-connected-rates-deck";
import {timeTrial,p1TimeRatesLabs,type P1TimeRatesModel} from "../src/lib/public-p1-connected-rates-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 7.4 · signed rates, inverse links and tangent errors",()=>{
  checkAdvancedHour(deck,"p1","orig_differentiation_rates",21,[
    "3,3/4","-5/12",300,300,"Both gain 3 cm²/s overall.|The wider strip lengthens at 0.5 cm/s.",
    15,-6,[-7,-2],48,"Both are ~\\pi/2~ cm/s.","-3/2",-5,"1/5","The horizontal rate could be any finite value.",
    "The gradient is zero.|The reading is inconsistent with the curve.","4,-3/2",2,2,"-2,5/2",50,
    "2/5,82/5","1/10","301/100","1/100","0,1/25","-1/50",
    "The estimate is 2.05.|The estimate is too high.|The gradient decreases as x increases.",-3,"-2/3","124/5,1/2500"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(1,"3","0.75")&&ok(16,"4","-1.5")&&ok(21,"0.4","16.4")&&ok(30,"24.8","0.0004"));
  assert(!ok(1,"3/4","3")&&!ok(2,"5/12")&&!ok(3,"5")&&!ok(4,"120")&&!ok(6,"7.5"));
  assert(!ok(7,"-24")&&!ok(8,"-7","2")&&!ok(9,"24")&&!ok(11,"3/2")&&!ok(12,"5")&&!ok(13,"2/5"));
  assert(!ok(16,"-1.5","4")&&!ok(17,"-2")&&!ok(18,"-2")&&!ok(19,"-2","-2.5")&&!ok(20,"5"));
  assert(!ok(21,"16.4","0.4")&&!ok(22,"0.1/1.1")&&!ok(23,"0.01")&&!ok(24,"1.01")&&!ok(25,"0","0"));
  assert(!ok(26,"0.02")&&!ok(28,"-1.5")&&!ok(29,"2/3")&&!ok(30,"24.8004","0"));
});

test("Verify flows, moving boundaries, inverse rates and arm orthogonality over every input",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6,a+" vs "+b);
  for(const model of Object.keys(p1TimeRatesLabs) as P1TimeRatesModel[]){
    const {fields,result}=p1TimeRatesLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=timeTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.feed){
        near(t.output*t.width*60,30*n-60*c);
        continue;
      }
      const d=(t.value(t.x+1e-5)-t.value(t.x-1e-5))/2e-5;
      near(d,t.factor);
      if(t.plane){
        const u=c/2;
        const areaRate=[2*Math.PI*n*u,Math.PI*n*u/2,2*n*u,3*n*u+3*u*n,Math.PI*u][k-1];
        near(t.output*(t.pi?Math.PI:1),areaRate);
        assert(t.x+.25*u>0);
      }else if(t.arm){
        near(t.x*t.x+t.y*t.y,t.length**2);
        near(t.x*c/2+t.y*t.output,0);
        near(Math.hypot(c/2,t.output),Math.abs(c/2)*t.length/t.y);
      }else if(t.inverse){
        if(Math.abs(d)<1e-8){
          assert.equal(t.input,null);
          assert.match(t.report,c?/No finite/:/not determined/);
        }else near(t.input!*d,c);
      }else{
        near(t.gap,-timeTrial(model,[n,k,last-c,2]).gap);
        near(t.output,d*t.gap);
        near(t.y+t.output+t.residual,t.value(t.x+t.gap));
        if(k===1||k===6)near(t.residual,t.gap*t.gap);
        if(k===5)assert(t.residual<=1e-12);
      }
    }
  }
});
