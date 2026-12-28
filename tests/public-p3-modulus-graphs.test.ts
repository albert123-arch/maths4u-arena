import assert from "node:assert/strict";
import test from "node:test";
import {p3ModulusGraphsDeck as deck} from "../src/lib/public-p3-modulus-graphs-deck";
import {modulusGraphsTrial,p3ModulusGraphsLabs,type P3ModulusGraphsModel} from "../src/lib/public-p3-modulus-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 1.1 · signs, corners, restricted ranges and level crossings",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_alg_modulus_graphs",21,[
    [3,1],[3,9],[3,-3,3],[-1,3],"The minimum value is 0|The axis of symmetry is x = −3",
    [-5,5],"3/2,3","1/2,1,3","(-1, 3)|(2, 0)|(5, 3)","The modulus of 3 − 2x|Twice the modulus of x − 1.5",
    [-3,-2],[3,-2],"-3/2,-2,2",[-6,4],[3,5],[1,3,1],"−2|0|7",[2,1],[-3,3],[-2,1],
    [-2,0],[2,1,0],[-1,-2],[-2,-1],"3/2,5/2",[4,8],[-2,2],"3/2,3,-2",[-3,3],[2,2]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"1.5","6/2")&&ok(13,"-1.5","-2","2")&&ok(25,"6/4","2.5")&&ok(30,"2","4/2"));
  assert(!ok(1,"-3","1")&&!ok(2,"3","-9")&&!ok(3,"3","3","3")&&!ok(4,"1","3"));
  assert(!ok(6,"-5","-5")&&!ok(7,"-3/2","-3")&&!ok(8,"1/2","1","-3"));
  assert(!ok(11,"-3","2")&&!ok(12,"-3","2")&&!ok(13,"1.5","-2","2")&&!ok(14,"6","6")&&!ok(15,"-3","11"));
  assert(!ok(16,"-1","3","1")&&!ok(18,"-4","-5")&&!ok(19,"-3","1")&&!ok(20,"-2","2"));
  assert(!ok(21,"-1","1")&&!ok(22,"0","1","2")&&!ok(23,"-1","3")&&!ok(24,"2","-1")&&!ok(25,"1","3"));
  assert(!ok(26,"4","16")&&!ok(27,"-2","-2")&&!ok(28,"1.5","3","2")&&!ok(29,"-1","3")&&!ok(30,"2","4"));
});

test("Every modulus experiment agrees with its two linear pieces and reflected points",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const key of Object.keys(p3ModulusGraphsLabs) as P3ModulusGraphsModel[]){
    const {fields,result}=p3ModulusGraphsLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=modulusGraphsTrial(key,v);
      assert.equal(result(v),t.report);
      for(const tex of [t.formula,t.expression])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const [num,den=1]=t.label.split("/").map(Number);
      near(t.a*num/den+t.b,0);
      near(t.f(t.h),t.v);
      near(t.f(t.reflect),t.y);
      near(t.f(t.h)-t.f(t.h-1),t.left);
      near(t.f(t.h+1)-t.f(t.h),t.right);
      const hits:number[]=[];
      for(let x=-8;x<=8;x+=.5){
        const y=t.v+(x-t.h)*(x<t.h?t.left:t.right);
        near(t.f(x),y);
        if(t.level&&y===i)hits.push(x);
        assert(t.scale>0?y>=t.v-1e-9:y<=t.v+1e-9);
      }
      assert.deepEqual(t.hits.map(x=>x||0),hits);
      if(t.distance)assert.equal(t.reflect,2*j-i);
      if(t.range)assert.equal(t.intercept,t.scale+k);
      if(t.fold||t.branches)assert.equal(t.y**2,(t.a*i+t.b)**2);
    }
  }
});
