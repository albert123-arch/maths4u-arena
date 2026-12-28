import assert from "node:assert/strict";
import test from "node:test";
import {p3ComplexAnglesDeck as deck} from "../src/lib/public-p3-modulus-and-argument-deck";
import {complexAngleTrial,p3ComplexAnglesLabs,type P3ComplexAnglesModel} from "../src/lib/public-p3-modulus-and-argument-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 9.3 · angular intervals, signs, coordinates and displacements",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_cx_modulus_argument",21,[
    5,53,[-5,5],-9,13,"3/4","-5/6","-1/3","2.159",-135,"5/4",1,0,"It is not defined","7/6",
    [0,4],[2,2],[-5,-5],14,-3,5,"1/2",-135,[3,-1],10,10,-7,"32,3/4",[6,-6],"5,3/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"5","-5")&&ok(6,".75")&&ok(7,"-10/12")&&ok(11,"1.25")&&ok(30,"5","1.5"));
  assert(!ok(1,"25")&&!ok(2,"7.28")&&!ok(3,"5")&&!ok(4,"9")&&!ok(5,"5"));
  assert(!ok(6,"-1/4")&&!ok(7,"1/6")&&!ok(8,"5/3")&&!ok(9,"2.158")&&!ok(10,"45"));
  assert(!ok(11,"-3/4")&&!ok(12,"-1")&&!ok(13,"2")&&!ok(15,"-5/6")&&!ok(16,"4","0"));
  assert(!ok(17,"2","3")&&!ok(18,"-5","5")&&!ok(19,"7")&&!ok(20,"3")&&!ok(21,"25"));
  assert(!ok(22,"-.5")&&!ok(23,"45")&&!ok(24,"4","-4")&&!ok(25,"5")&&!ok(26,"100")&&!ok(27,"3"));
  assert(!ok(28,"32","-1/4")&&!ok(29,"-6","6")&&!ok(30,"5","-.5"));
});

test("9709 P3 9.3 · reconstruct every point in both angle conventions and isolate zero",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-10);
  for(const key of Object.keys(p3ComplexAnglesLabs) as P3ComplexAnglesModel[]){
    const lab=p3ComplexAnglesLabs[key];
    for(let n=0;n<=lab.fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=complexAngleTrial(key,seed),{distance:r,angle:a}=t;
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      if(a===null){assert.equal(r,0);assert.equal(t.deg,null);continue}
      assert(r>0);
      assert(t.range&&j?a>=0&&a<2*Math.PI:a>-Math.PI&&a<=Math.PI);
      near(t.a[0]+r*Math.cos(a),t.b[0]);near(t.a[1]+r*Math.sin(a),t.b[1]);
      if(Math.abs(t.y)<1e-10&&t.x<0)near(a,Math.PI);
      if(t.polar)near(r,i?4:2);
      if(t.step){
        const rev=complexAngleTrial(key,[n,i,1-j,2]);
        near(rev.distance,r);near(Math.abs(a-rev.angle!),Math.PI);
      }
    }
  }
});
