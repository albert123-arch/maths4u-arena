import assert from "node:assert/strict";
import test from "node:test";
import {p1RevolutionDeck as deck} from "../src/lib/public-p1-revolution-deck";
import {band,orbit,revolutionTrial,revolutionView,p1RevolutionLabs,type P1RevolutionModel} from "../src/lib/public-p1-revolution-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 8.4 · solids about either coordinate axis and volumes with missing centres",()=>{
  checkAdvancedHour(deck,"p1","orig_integration_volumes",21,[
    [4,12],9,32,"32/5","The radius at x = 1 is 2.|The section area at x = 1 is ~4\\pi~.|The volume is ~9\\pi~.",
    "2,32/3",3,"5/2","1,10/3","~16\\pi~",[1,8],"32/3","1,5,16/3","~\\pi\\int_0^2 y^4\\,dy~",18,
    [5,12],"136/15","64/15","9,81/2","128/5",4,"5/2","3/2",[5,10],"9/2",
    "The volume is multiplied by 4.|The last disc area doubles.|The end radius is multiplied by ~\\sqrt2~.",
    21,"9/4","~\\pi\\int_0^2(4x^2-x^4)\\,dx~","15/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(4,"6.4")&&ok(9,"1","20/6")&&ok(19,"9","40.5")&&ok(30,"7.5"));
  assert(!ok(1,"2","6")&&!ok(2,"4.5")&&!ok(3,"16")&&!ok(4,"8/3")&&!ok(6,"-2","32/3"));
  assert(!ok(7,"1.5")&&!ok(8,"-5/2")&&!ok(9,"1","14/3")&&!ok(11,"1","16/3")&&!ok(12,"8/3"));
  assert(!ok(13,"0","2","16/3")&&!ok(15,"36")&&!ok(16,"1","3")&&!ok(17,"68/15"));
  assert(!ok(18,"32/3")&&!ok(19,"9","81")&&!ok(20,"32")&&!ok(21,"-4")&&!ok(22,"5"));
  assert(!ok(23,"9/8")&&!ok(24,"5","5")&&!ok(25,"9")&&!ok(27,"25")&&!ok(28,"13/4")&&!ok(30,"8"));
});

test("Section endpoints, bore, full volume and all camera positions respect the chosen axis",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7,a+" vs "+b);
  for(const model of Object.keys(p1RevolutionLabs) as P1RevolutionModel[]){
    const {fields,result}=p1RevolutionLabs[model],[[,l,h],[,min,max]]=fields;
    for(let k=min;k<=max;k++)for(let n=l;n<=h;n++){
      const v=[n,k,0,0,2],t=revolutionTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const section=(z:number)=>{
        const u=t.shape.near(z),v=t.shape.far(z);
        const square=Math.max(u*u,v*v)-(Math.min(u,v)<=0&&Math.max(u,v)>=0?0:Math.min(u*u,v*v));
        near(band(t.shape,z).area,square);
        return square;
      };
      // Two panels split the change of outer radius at x = 1. A three-point rule
      // is exact on each panel for these squared profiles of degree at most four.
      let sum=0;
      for(let j=0;j<2;j++){
        const half=(t.end-t.lo)/4,m=t.lo+(2*j+1)*half,d=half*Math.sqrt(3/5);
        sum+=half*(5*section(m-d)+8*section(m)+5*section(m+d))/9;
      }
      near(t.volume,sum);
      near(t.area,section(t.cut));
      assert(t.outer>=t.inner&&t.inner>=0&&t.volume>=-1e-9);
      for(let turn=0;turn<12;turn++){
        const view=revolutionView(revolutionTrial(model,[n,k,turn,0,2]));
        for(const {z,outer,inner} of view.rings){
          assert(outer>=inner);
          const [x,y,w]=orbit(t.vertical,z,outer,turn*Math.PI/6);
          near(t.vertical?y:x,z);
          near(Math.hypot(t.vertical?x:y,w),outer);
          const [px,py]=view.screen(z,outer,turn*Math.PI/6).split(",").map(Number);
          assert(px>=127&&px<=313&&py>=61&&py<=247);
        }
      }
    }
  }
});
