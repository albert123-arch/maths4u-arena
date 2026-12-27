import assert from "node:assert/strict";
import test from "node:test";
import {amSmallIncrementsDeck as deck} from "../src/lib/public-am-small-increments-deck";
import {incrementTrial,type AmSmallIncrementsModel,amSmallIncrementsLabs} from "../src/lib/public-am-small-increments-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-10)=>assert(Math.abs(x-y)<eps,x+" vs "+y);

test("0606 14.7b · signed increments, value estimates and percentage error",()=>{
  checkAdditionalHour(deck,"d1-increments",21,[
    [.24,9.24],-.56,[-.3,-.2975],.25,[0,.0036],2.02,2.99,-.01,.09,"It is too high.",
    .98,[.0125,.5125],.245,.05,"The negative step",.93,.09,-.08,"The estimate is 1 and is too high.",
    "1/60",-.06,[6,6.09],[-3.24,-4],-4,3,2,"100/121",4.995,1.06,[3,3.09]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(1,"6/25","231/25")&&ok(3,"-3/10","-119/400")&&ok(20,"3/180")&&ok(27,"200/242"));
  assert(!ok(14,"1/0")&&!ok(23,"-3.24")&&!ok(27,"0.8264"));
  for(const [n,...a] of [[1,9.24,.24],[2,.56],[3,-.3,-.3],[4,.5],[5,0,0],[6,.02],[7,3.01],[8,3.99],
    [9,.009],[11,1.02],[12,-.0125,.4875],[13,.23],[14,-.05],[16,-.07],[17,1.09],[18,.08],[20,3],
    [21,.03],[22,6,6],[23,-4,-3.24],[24,4],[25,6],[26,8],[27,1],[28,5.005],[29,1.02],[30,-3,2.91]]){
    assert(!ok(n,...a.map(String)));
  }
});

test("All tangent readings match numerical gradients and signed residuals",()=>{
  for(const model of Object.keys(amSmallIncrementsLabs) as AmSmallIncrementsModel[]){
    const {fields,result}=amSmallIncrementsLabs[model];
    for(let b=fields[1][1];b<=fields[1][2];b++){
      for(let power=1;power<=(model==="amRelativeStep"?3:1);power++){
        for(let k=-10;k<=10;k++){
          const seed=fields.length===4?[k,b,power,2]:[k,b,2];
          const d=incrementTrial(model,seed),{a,rule,h}=d;
          const step=.00001;
          const slope=(rule.fn(a+step)-rule.fn(a-step))/(2*step);
          close(d.m,slope,1e-6);
          close(d.change,d.predicted+d.error);
          close(d.estimate+d.error,rule.fn(a+h));
          assert.equal(d.direction,k===0?"exact":d.estimate<d.actual?"underestimate":"overestimate");
          if(model==="amSquareStep")close(d.error,h*h);
          if(model==="amNearbyRoot")assert(d.error<=0);
          if(model==="amReciprocalStep")close(d.error,h*h/(a*a*(a+h)));
          if(model==="amRelativeStep")close(d.relative!,[2,-1,.5][power-1]*k);
          assert.doesNotMatch(result(seed),/Infinity|NaN|undefined/);
        }
      }
    }
  }
});

test("Thirty starting positions represent the stated measurements, including degrees and scaled quantities",()=>{
  const read=(n:number)=>{
    const {model,seed}=deck.fullLesson[n-1];
    return incrementTrial(model as AmSmallIncrementsModel,seed);
  };
  close(read(1).predicted,.24);close(read(1).estimate,9.24);close(read(2).predicted,-.56);
  close(read(3).change,-.2975);close(read(3).predicted,-.3);
  close(read(4).gap(4)/read(4).error,.25);close(read(5).estimate,0);close(read(5).actual,.0036);
  close(read(6).estimate,2.02);close(read(7).estimate,2.99);close(read(8).predicted,-.01);
  close(read(9).predicted,.009);close(read(9).h,.09);assert.equal(read(10).direction,"overestimate");
  close(read(11).estimate,.98);close(read(12).predicted,.0125);close(read(12).estimate,.5125);
  close(read(13).estimate,.245);close(read(14).predicted,-.002);close(read(14).h,.05);
  assert(read(15).error>read(15).gap(10));close(read(16).estimate,.93);close(read(17).estimate,.09);
  close(read(18).estimate,-.08);assert.equal(read(19).direction,"overestimate");close(read(19).estimate,1);
  close(read(20).estimate,Math.PI/60);close(read(20).actual,Math.sin(Math.PI/60));close(read(21).estimate,-.06);
  close(read(22).relative!,6);close(100*read(22).change/read(22).base,6.09);
  close(read(23).predicted,-3.24);close(read(23).relative!,-4);close(read(24).relative!,-4);
  close(read(25).relative!,3);close(read(26).relative!,4);close(read(26).k,2);
  close(100*read(27).error/read(27).actual,100/121);close(read(28).estimate,4.995);
  close(read(29).estimate,1.06);close(read(30).relative!,3);close(12*read(30).estimate,3.09);
});
