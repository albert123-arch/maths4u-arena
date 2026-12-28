import assert from "node:assert/strict";
import test from "node:test";
import {p3PolarCalculationsDeck as deck} from "../src/lib/public-p3-polar-calculations-deck";
import {polarTrial,p3PolarCalculationsLabs,type P3PolarCalculationsModel} from "../src/lib/public-p3-polar-calculations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 9.4 · project, multiply, divide, reduce and take both square roots",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_cx_polar",21,[
    [0,-6],7,"32,-3/4","-2/3","~3e^{5\\pi\\mathrm i/3}~|~3(\\cos\\tfrac{\\pi}{3}-\\mathrm i\\sin\\tfrac{\\pi}{3})~",
    "15/2",[-12,0],2,-18,"5,5/12",15,[0,-2],90,"4,-1/2","1,1/4","-1/2",1,"5/4","3/4","It is undefined",
    7,"-3/4,1/4",[-6,6],"5/2",[3,-3],18,[-150,30],"10,-2/3",[0,6],[8,150]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"32","-.75")&&ok(10,"5","10/24")&&ok(22,".25","-.75")&&ok(27,"30","-150"));
  assert(!ok(1,"6","0")&&!ok(2,"-7")&&!ok(3,"32","5/4")&&!ok(4,"1/3"));
  assert(!ok(6,"10/3")&&!ok(7,"12","0")&&!ok(8,"4")&&!ok(9,"18")&&!ok(10,"5","-5/12"));
  assert(!ok(11,"12/5")&&!ok(12,"0","2")&&!ok(13,"-45")&&!ok(14,"4",".5")&&!ok(15,"7","0"));
  assert(!ok(16,"3/2")&&!ok(17,"-1")&&!ok(18,"-.75")&&!ok(19,"11/4"));
  assert(!ok(21,"-7")&&!ok(22,"1/4","5/4")&&!ok(23,"6")&&!ok(24,"-5/2")&&!ok(25,"-3","3"));
  assert(!ok(26,"9")&&!ok(27,"30","210")&&!ok(28,"10","4/3")&&!ok(29,"0","-6")&&!ok(30,"8","-30"));
});

test("9709 P3 9.4 · compare all angular models with Cartesian arithmetic",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-10);
  for(const key of Object.keys(p3PolarCalculationsLabs) as P3PolarCalculationsModel[]){
    const lab=p3PolarCalculationsLabs[key];
    for(let n=0;n<=lab.fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=polarTrial(key,seed),[a,b]=t.a,[x,y]=t.b;
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      assert(t.radius>0&&t.radius<=4&&t.principal>-Math.PI&&t.principal<=Math.PI);
      near(t.radius,Math.hypot(x,y));
      near(t.radius*Math.cos(t.principal),x);near(t.radius*Math.sin(t.principal),y);
      if(t.multiply){
        const c=(i+1)/2,d=(j?-1:1)*c*Math.sqrt(3);
        near(a*c-b*d,x);near(a*d+b*c,y);
      }else if(t.divide){
        const d=(j?-1:1)*(i+1);
        near(-y*d,a);near(x*d,b);
      }else if(t.roots){
        near(x*x-y*y,a);near(2*x*y,b);
        const other=polarTrial(key,[n,i,1-j,0]);
        near(x,-other.b[0]);near(y,-other.b[1]);
      }else{
        near(x,a);near(y,b);
        if(t.wrap)near(t.angle-t.alpha,(j?-2:2)*Math.PI);
      }
    }
  }
});
