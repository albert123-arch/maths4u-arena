import assert from "node:assert/strict";
import test from "node:test";
import {amConnectedRatesDeck as deck} from "../src/lib/public-am-connected-rates-deck";
import {connectedTrial,type AmConnectedRatesModel,withPi} from "../src/lib/public-am-connected-rates-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.7a · signed rates, inverse readings and geometric dimensions",()=>{
  checkAdditionalHour(deck,"d1-connected-rates",21,[
    [7,10.5],6,-1.5,-2.5,.5,-1.5,-2,1,"The readings are inconsistent.","It could be any finite rate.",
    6,6.5,-6,[.5,2],1.5,13.5,72,-.25,6.75,-.5,4,2,-.75,-1,2,2,
    "When the foot is 4 m from the wall",-1.25,-.25,[4,-1.125]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(1,"7","21/2")&&ok(19,"27/4")&&ok(30,"4","-9/8"));
  assert(!ok(18,"1/0")&&!ok(30,"4")&&!ok(28,"-1.2501"));
  for(const [n,...a] of [[1,7,7],[2,-6],[3,1.5],[4,2.5],[5,2],[6,-54],[7,2],[8,-1],[11,8],[12,3.5],
    [13,6],[14,2,.5],[15,3],[16,9],[17,36],[18,.25],[19,9],[20,.5],[21,1],[22,.5],[23,.75],[24,1],
    [25,-2],[26,-2],[28,1.25],[29,.25],[30,4,1.125]])assert(!ok(n,...a.map(String)));
});

test("The local factor agrees with central differences and round trips distinguish zero factors",()=>{
  const functions=[(x:number)=>x*(x+3),(x:number)=>x*(3-x),(x:number)=>12/x,(x:number)=>x*(x*x-2),Math.log,
    (x:number)=>Math.exp(x)/Math.E];
  const planes=[(x:number)=>x*x,(x:number)=>x*(2*x+1),(x:number)=>Math.PI*x*x,(x:number)=>2*Math.PI*x];
  const solids=[(x:number)=>x**3,(x:number)=>4*Math.PI*x**3/3,(x:number)=>9*Math.PI*x,(x:number)=>Math.PI*(x/2)**2*x/3];
  const verify=(model:AmConnectedRatesModel,k:number,f:(x:number)=>number,i:number)=>{
    for(let speed=-8;speed<=8;speed++){
      const d=connectedTrial(model,[k,i+1,speed,0,2]),x=d.x,h=1e-5,c=d.pi?Math.PI:1;
      assert(Math.abs(d.value*c-f(x))<1e-9);
      assert(Math.abs(d.f*c-(f(x+h)-f(x-h))/(2*h))<1e-6);
      assert(Math.abs(d.output*c-(f(x+h*speed/4)-f(x-h*speed/4))/(2*h))<1e-6);
    }
  };
  for(let k=1;k<=10;k++)functions.forEach((f,i)=>{
    verify("amTimeChain",k,f,i);
    for(let rate=-12;rate<=12;rate++){
      const d=connectedTrial("amReverseRate",[k,i+1,rate,2]);
      if(i===1&&k===3){
        assert.equal(d.input,null);
        assert.equal(d.report,rate?"No finite input rate works":"Input rate cannot be determined");
      }else assert(Math.abs(d.input!*d.f-rate)<1e-9);
    }
  });
  for(let k=1;k<=8;k++){
    planes.forEach((f,i)=>verify("amPlaneFlow",k,f,i));
    solids.forEach((f,i)=>verify("amSolidFlow",k,f,i));
  }
  assert.equal(withPi(-1,true),"−π");assert.equal(withPi(0,true),"0");
});

test("Every turn preserves the physical rate, and both ladder endpoints obey the fixed length constraint",()=>{
  for(let k=1;k<=8;k++)for(let i=1;i<=4;i++)for(let turn=0;turn<12;turn++){
    const d=connectedTrial("amSolidFlow",[k,i,3,turn,2]);
    assert.equal(d.turn,30*turn);
    assert.equal(d.report,connectedTrial("amSolidFlow",[k,i,3,0,2]).report);
  }
  for(let k=1;k<=9;k++)for(let speed=-8;speed<=8;speed++){
    const d=connectedTrial("amLadderFlow",[k,speed,2]);
    assert(Math.abs(d.x*d.x+d.value*d.value-25)<1e-10);
    assert(Math.abs(d.x*d.input!+d.value*d.output)<1e-10);
    assert.equal(d.input,speed/4);
  }
});
