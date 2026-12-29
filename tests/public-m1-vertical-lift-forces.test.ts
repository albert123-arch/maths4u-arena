import assert from "node:assert/strict";
import test from "node:test";
import {m1VerticalLiftDeck as deck} from "../src/lib/public-m1-vertical-lift-forces-deck";
import {liftTrial,m1VerticalLiftLabs,type M1VerticalLiftModel} from "../src/lib/public-m1-vertical-lift-forces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 4.2 · scale readings, vertical signs, loss of contact and a three-stage trip",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_dyn_vertical",21,[
    400,720,[400,280],"Its weight and the normal reaction",4400,320,[-6,720],425,1,"It is smaller than the weight",
    "5/2","-5/2",45,"-3/2",-1,[40,0],8,"The block loses contact and falls freely","1/4",4,
    [550,450],100,[400,-6],600,54,3,"3/2",540,"-3/2",[0,10]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"2.5")&&ok(12,"-2.5")&&ok(19,"0.25")&&ok(27,"1.5")&&ok(29,"-1.5"));
  assert(!ok(1,"40")&&!ok(2,"480")&&!ok(3,"400","520")&&!ok(5,"3850"));
  assert(!ok(6,"480")&&!ok(7,"-10","480")&&!ok(8,"575")&&!ok(9,"3/5"));
  assert(!ok(11,"12.5")&&!ok(12,"2.5")&&!ok(13,"54")&&!ok(14,"1.5")&&!ok(15,"1"));
  assert(!ok(16,"0","0")&&!ok(17,"80")&&!ok(19,"1.5")&&!ok(20,"2")&&!ok(21,"450","550"));
  assert(!ok(22,"600")&&!ok(23,"600","6")&&!ok(24,"400")&&!ok(25,"72")&&!ok(26,"6"));
  assert(!ok(27,"2/3")&&!ok(28,"360")&&!ok(29,"1.5")&&!ok(30,"0","12"));
});

test("9709 M1 4.2 · normal force is unilateral and signed areas predict the lift displacement",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  for(const key of Object.keys(m1VerticalLiftLabs) as M1VerticalLiftModel[]){
    for(const i of [0,1])for(const j of [0,1]){
      let height=0,v=0;
      for(let n=0;n<=12;n++){
        const values=[n,i,j,2],d=liftTrial(key,values);
        katex.renderToString(d.formula,{strict:"error",throwOnError:true});
        assert.equal(m1VerticalLiftLabs[key].result(values),d.report);
        near(d.R-d.weight,d.m*d.a);
        assert(d.R>=0&&d.gap>=0&&d.a>=-10);
        near(d.R*d.gap,0);
        if(d.scale||d.signs)near(d.R,liftTrial(key,[n,i,1-j,2]).R);
        if(d.floor){
          near(d.gap,Math.max(0,n-10)*(j?1:.25)/2);
          assert.equal(d.R===0,n>=10);
          if(n>10)near(d.a,-10);
        }
        if(d.stages){
          near(height,d.height);near(d.v!,v);
          assert(d.level>=0&&d.level<=1);
          height+=v+d.a/2;v+=d.a;
          if(n===12){near(v,0);near(height,(j?-1:1)*(i?54:27))}
        }
      }
    }
  }
});
