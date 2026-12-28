import assert from "node:assert/strict";
import test from "node:test";
import {p1CurveRecoveryDeck as deck} from "../src/lib/public-p1-curve-recovery-deck";
import {recoveryTrial,p1CurveRecoveryLabs,type P1CurveRecoveryModel} from "../src/lib/public-p1-curve-recovery-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 8.2 · recover curves from height and direction conditions",()=>{
  checkAdvancedHour(deck,"p1","orig_integration_curve_equations",21,[
    3,[-5,-1],"~y=4x-x^2-3~",
    "The curve passes through (1, 4).|The vertical intercept is 6.|The tangent at x = 1 passes through (3, 5).",
    -8,[3,6],[5,4],"It needs another condition on the negative branch.",[-1,2],"2/3",
    [14,16],2,"~(0,3)~|~(3,6)~|~(4,3)~",-3,4,[3,-1],-1,"Every real C gives this normal.",
    "1/3,0,2","~y=x^2-2x~",[2,1],[-3,0],[-9,7],[-4,5,5],[-6,-11],4,
    "~a=3~|~C=6~ in ~y=x^3+ax+C~.|The curve is increasing everywhere.","5/2",-7,[-14,17,30]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(10,"4/6")&&ok(19,"2/6","0","2")&&ok(28,"2.5")&&ok(30,"-14","17","30"));
  assert(!ok(1,"7")&&!ok(2,"-1","-5")&&!ok(5,"-5")&&!ok(6,"4","7")&&!ok(7,"5","6"));
  assert(!ok(9,"1","0")&&!ok(10,"6")&&!ok(11,"16","14")&&!ok(12,"-3")&&!ok(14,"3"));
  assert(!ok(15,"-2")&&!ok(16,"3","-2")&&!ok(17,"3")&&!ok(19,"-3","0","2"));
  assert(!ok(21,"1","2")&&!ok(22,"-3","2")&&!ok(23,"-9","-7")&&!ok(24,"-4","5","4"));
  assert(!ok(25,"-6","-17")&&!ok(26,"-6")&&!ok(28,"1/2")&&!ok(29,"-3")&&!ok(30,"-14","17","-30"));
});

test("Each fitted point and slope holds on its interval, including normals and two-branch examples",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6,a+" vs "+b);
  for(const model of Object.keys(p1CurveRecoveryLabs) as P1CurveRecoveryModel[]){
    const {fields,result}=p1CurveRecoveryLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=recoveryTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert(t.valid(t.h));
      if(t.point){
        assert(Number.isInteger(t.target)&&t.target>=l&&t.target<=h);
        near(t.value(t.h)+t.target-t.step,t.height);
        assert.equal(t.report.includes("Exact fit."),t.value(t.h)===t.height);
      }else near(t.value(t.h),t.height);
      if(t.touch){
        near(t.value(t.h)-t.m*t.h,c);
        if(t.m===0)assert.equal(t.normal,null);
        else near(t.m*t.normal!,-1);
      }
      if(t.branch){
        assert(!t.valid(t.constraint.boundary));
        const allowed=[t.x>-.5,t.x>0,t.x>-1/3,t.x<2.5,t.x<1][k-1];
        assert.equal(t.valid(t.x),allowed);
        if(!allowed){
          assert.equal(t.y,null);assert.equal(t.g,null);
          assert.equal(t.other,!!(k===2&&t.x<0||k===5&&t.x>1));
          continue;
        }
      }
      if(t.parameter)near(t.slope(t.h),c);
      if(t.move)near(t.y!-t.height,(t.x-t.h)*(t.m+4*t.slope((t.x+t.h)/2)+t.g!)/6);
      near((t.value(t.x+1e-5)-t.value(t.x-1e-5))/2e-5,t.g!);
    }
  }
});
