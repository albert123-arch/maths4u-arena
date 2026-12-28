import assert from "node:assert/strict";
import test from "node:test";
import {m1ForceComponentsDeck as deck} from "../src/lib/public-m1-components-and-resultants-deck";
import {componentTrial,m1ForceComponentsLabs,type M1ForceComponentsModel} from "../src/lib/public-m1-components-and-resultants-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 1.2 · axis choice, signed components, resultants and equilibrants",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_forces_resolving_forces",21,[
    25,"25/2",20,[48,36],9,-20,"Both negative","-14.79",-48,[0,-9],50,"143.1",17,270,
    "Zero magnitude with no unique direction",1900,28,"34.64",[11,45],90,[20,-30],29,138,[7,-5],34,40,14,-19,225,[-15,20]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"12.5")&&ok(4,"96/2","72/2")&&ok(30,"-30/2","20"));
  assert(!ok(1,"43.3")&&!ok(2,"25")&&!ok(3,"34.64")&&!ok(4,"36","48")&&!ok(5,"12.73"));
  assert(!ok(6,"20")&&!ok(8,"14.79")&&!ok(8,"-14.8")&&!ok(9,"48")&&!ok(10,"0","9"));
  assert(!ok(11,"70")&&!ok(12,"36.9")&&!ok(13,"23")&&!ok(14,"-90"));
  assert(!ok(16,"43.59")&&!ok(17,"56")&&!ok(18,"34.6")&&!ok(19,"45","11")&&!ok(20,"0"));
  assert(!ok(21,"-20","30")&&!ok(22,"41")&&!ok(23,"498")&&!ok(24,"-7","5")&&!ok(25,"8.5"));
  assert(!ok(26,"80")&&!ok(27,"0")&&!ok(28,"19")&&!ok(29,"45")&&!ok(30,"15","-20"));
});

test("9709 M1 1.2 · reconstruct directions and use the cosine rule on every diagram",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  const rad=Math.PI/180;
  for(const key of Object.keys(m1ForceComponentsLabs) as M1ForceComponentsModel[]){
    const lab=m1ForceComponentsLabs[key];
    for(let n=0;n<=lab.fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=componentTrial(key,seed);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      if(t.direction===null){assert(t.x===0&&t.y===0&&t.magnitude===0)}
      else{
        assert(t.direction>=0&&t.direction<360);
        near(t.magnitude*Math.cos(t.direction*rad),t.x);
        near(t.magnitude*Math.sin(t.direction*rad),t.y);
      }
      if(t.ref||t.signs){
        near(t.magnitude,t.P);
        const a=n*10*rad;
        near(t.x,t.P*(t.ref&&i?Math.sin(a):Math.cos(a))*(t.signs&&i?-1:1));
        near(t.y,t.P*(t.ref&&i?Math.cos(a):Math.sin(a))*(t.signs&&j?-1:1));
      }
      if(t.triangle){
        near(t.magnitude**2,t.P**2+t.Q**2+2*t.P*t.Q*Math.cos(n*20*rad));
        near(t.y,(j?-1:1)*t.Q*Math.sin(n*20*rad));
      }
      if(t.net&&j){assert.equal(t.y,0);assert.equal(t.direction,n<4?180:n>4?0:null)}
      if(t.restore&&j){near(t.x+t.bx,0);near(t.y+t.by,0)}
    }
  }
});
