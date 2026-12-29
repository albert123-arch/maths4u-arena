import assert from "node:assert/strict";
import test from "node:test";
import {fp1VectorBasicsDeck as deck} from "../src/lib/public-fp1-vector-fundamentals-deck";
import {foundationTrial,fp1VectorBasicsLabs,type FP1VectorBasicsModel} from "../src/lib/public-fp1-vector-fundamentals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,from,length3,plus,times} from "../src/lib/public-p3-space";

test("9231 FP1 6.1 · choose a tail, normalise a direction and distinguish signed components from lengths",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_fundamentals",21,[
    [3,-4,3],[2,1,-1],[-2,4,-5],"The directed displacement from A′ to B′ equals that from A to B",[-1,5,4],
    9,"1/3,-2/3,2/3",-2,[3,3,-1],"The zero vector",-3,"8/9","Obtuse",45,142,3,2,[-4,4],"The angle is undefined",5,
    2,"4/3,2/3,4/3","-2/3","The component becomes −7 and the projected vector is unchanged",5,2,-2,
    "-2/3,1/3,2/3",-2,[-10,10]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"2/6","-4/6","4/6")&&ok(12,"16/18")&&ok(22,"8/6","4/6","8/6")&&ok(23,"-4/6"));
  assert(!ok(1,"-3","4","-3")&&!ok(2,"-3","3","-4")&&!ok(3,"2","-4","5")&&!ok(5,"-2","10","8"));
  assert(!ok(6,"81")&&!ok(7,"2","-4","4")&&!ok(8,"2")&&!ok(9,"2","4","-4")&&!ok(11,"9"));
  assert(!ok(12,"8")&&!ok(14,"135")&&!ok(15,"38")&&!ok(16,"-3")&&!ok(17,"1")&&!ok(18,"4","-4"));
  assert(!ok(20,"-5")&&!ok(21,"6")&&!ok(22,"2","1","2")&&!ok(23,"2/3")&&!ok(25,"25"));
  assert(!ok(26,"4")&&!ok(27,"2")&&!ok(28,"2/3","-1/3","-2/3")&&!ok(29,"2")&&!ok(30,"10","10"));
});

test("9231 FP1 6.1 · project in space independently of the camera and axis orientation",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(fp1VectorBasicsLabs) as FP1VectorBasicsModel[]){
    for(let n=0;n<=6;n++)for(const i of [0,1]){
      const values=[0,n,i,2],d=foundationTrial(key,values),e=foundationTrial(key,[0,n,1-i,2]);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(let turn=0;turn<=12;turn++)assert.equal(fp1VectorBasicsLabs[key].result([turn,n,i,2]),d.report);
      if(d.shift){
        assert.deepEqual(d.diff,times(i?-1:1,[3,-4,3]));
        assert.deepEqual(plus(i?d.b:d.a,d.diff),i?d.a:d.b);
      }else if(d.unit){
        near(length3(d.b),1);near(dot(d.b,d.a),length3(d.a));
      }else if(d.project){
        near(dot(d.b,from(d.foot,d.a)),0);near(length3(d.foot),Math.abs(d.component));
        near(length3(from(d.foot,e.foot)),0);near(d.component,-e.component);
        near(length3(d.a)**2,d.component**2+length3(from(d.foot,d.a))**2);
      }else{
        const c=length3(d.a)**2+length3(d.b)**2-length3(from(d.a,d.b))**2;
        near(c,2*d.product);
        assert.equal(d.angle==="Right angle",Math.abs(c)<1e-8);
        assert.equal(d.angle==="Obtuse angle",c< -1e-8);
      }
    }
  }
});
