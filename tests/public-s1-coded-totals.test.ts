import assert from "node:assert/strict";
import test from "node:test";
import {s1CodedTotalsDeck as deck} from "../src/lib/public-s1-coded-totals-deck";
import {codedTotalsTrial,s1CodedTotalsLabs,type S1CodedTotalsModel} from "../src/lib/public-s1-coded-totals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 3.2 · non-zero code means, both signs and cross terms",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_var_coded_totals",21,[
    [11,5],[9,6],"The codes sum to zero.",104,1.96,[23,45],[12,8],[5,26,21],6,
    "The range doubles.|The variance quadruples.|The SD doubles.",[-8,36],28,5,[12,16],12,[32,436],208,-252,[-4,28],
    "The offset is zero.|The coded mean is zero.",[-4,4],[-3,39],[6,30],[-3,30],
    "An output at an input different from the mean",0,28,[-8,40,6],[24,224,20],[2,4,22]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"18/2","12/2")&&ok(5,"49/25")&&ok(18,"-504/2")&&ok(21,"-8/2","8/2"));
  assert(!ok(1,"11","6")&&!ok(2,"11","6")&&!ok(4,"32")&&!ok(5,"1.4")&&!ok(6,"23","15")&&!ok(7,"12","-8"));
  assert(!ok(8,"26","5","21")&&!ok(9,"18")&&!ok(11,"16","60")&&!ok(12,"60")&&!ok(13,"-5")&&!ok(14,"2","16"));
  assert(!ok(15,"10")&&!ok(16,"32","316")&&!ok(17,"528")&&!ok(18,"252")&&!ok(19,"4","28"));
  assert(!ok(21,"4","-4")&&!ok(22,"3","-3")&&!ok(23,"30","6")&&!ok(24,"3","6")&&!ok(26,"1"));
  assert(!ok(27,"58")&&!ok(28,"-8","32","4")&&!ok(29,"24","352","20")&&!ok(30,"-2","32","14"));
});

test("Compare reconstructed values with signed affine moments and two-origin identities",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1CodedTotalsLabs) as S1CodedTotalsModel[]){
    const {fields,result}=s1CodedTotalsLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let step=l;step<=h;step++){
      const v=[step,k,c,2],t=codedTotalsTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{throwOnError:true,strict:"error"});
      near(t.restored.sum,4*t.a+t.b*t.D);
      near(t.restored.squares,t.constant+t.cross+t.last);
      near(t.restored.variance,t.b**2*(t.E/4-(t.D/4)**2));
      near(t.restored.sd,Math.abs(t.b)*t.codes.sd);
      near(t.xRange,Math.abs(t.b)*t.uRange);
      if(t.shift||t.offset){
        assert.deepEqual(t.x,t.raw);
        near(t.totalAt(t.h),t.E);
        near(t.base.sum-4*t.h,t.D);
        near(t.original.variance,t.codes.variance);
      }
      if(t.lines){
        near(t.slope(t.codes.mean,1),18);
        near(t.slope(t.codes.mean,-1),18);
        near(t.slope(0,c?-1:1),t.a);
        assert.notEqual(t.slope(t.codes.mean+1,1),t.slope(t.codes.mean+1,-1));
      }
    }
  }
});
