import assert from "node:assert/strict";
import test from "node:test";
import {amStationaryPointsDeck as deck} from "../src/lib/public-am-stationary-points-deck";
import {amStationaryPointsLabs,stationaryTrial,type AmStationaryPointsModel} from "../src/lib/public-am-stationary-points-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.6 · complete coordinates, rejected candidates and exact angle coefficients",()=>{
  checkAdditionalHour(deck,"d1-stationary-points",21,[
    [2,-1],[-1.5,-3.25],"Its x coordinate stays fixed and its height increases by 1.",-1,-2,
    [-1,1],[3,-1],[0,4],"(0, 4)|(2, 0)",[2,-15],0,3,[0,2],-26,[-4,4],[2,4],0,
    [1,.5],[2,12],[1,-1],[.5,.5],[1,1],"Only the input 0 is stationary.",
    [1,-1],3,[.25,1.25],"5/3",[-1,12],[0,1],[3,2]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(2,"-3/2","-13/4")&&ok(6,"1","-1")&&ok(26,"1/4","5/4")&&ok(27,"10/6"));
  assert(!ok(6,"1")&&!ok(27,"1.66667")&&!ok(27,"5/0")&&!ok(21,"0.5"));
  for(const [n,...a] of [[1,2,0],[2,1.5,-3.25],[4,1],[5,-3],[6,0,1],[7,-1,3],[8,2,0],[10,2,0],
    [11,1],[12,2],[13,0,0],[14,-12],[15,-2,2],[16,-2,-4],[17,1],[18,.5,1],[19,2,0],[20,1,0],[21,1,1],
    [22,1,0],[24,-1,1],[25,5],[26,.25,.75],[27,1/3],[28,-1,-12],[29,0,0],[30,2,3]])assert(!ok(n,...a.map(String)));
});

test("Every translated quadratic has one stationary input and the height changes with the constant",()=>{
  for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++){
    const d=stationaryTrial("amVertexProbe",[-b,b,c,2]);
    assert.equal(d.indices.length,1);assert.equal(d.next||0,-b||0);assert.equal(d.m,0);
    assert.equal(d.y,c-b*b/4);
    for(let k=-5;k<=5;k++){
      const t=k/2;
      assert.equal(d.fn(t),(t+b/2)**2+c-b*b/4);
      assert.equal(d.slope(t),k+b);
    }
  }
});

test("Independent derivatives, every allowed rail zero, gaps and cycling through all points",()=>{
  const verify=(model:AmStationaryPointsModel,roots:number[][])=>{
    const [[,lo,hi],[,,count]]=amStationaryPointsLabs[model].fields;
    assert.equal(count,roots.length);
    for(const [i,expected] of roots.entries()){
      const hits:number[]=[];
      for(let k=lo;k<=hi;k++){
        const d=stationaryTrial(model,[k,i+1,2]),x=d.x,h=1e-6;
        assert.deepEqual(d.indices,expected);
        if(d.y===null){assert.equal(d.m,null);continue;}
        if(d.m===0)hits.push(k);
        const f=d.curve.value;
        assert(Math.abs((f(x+h)-f(x-h))/(2*h)-d.m!)<1e-6);
        assert(Math.abs(d.y)<=d.top+1e-10&&Math.abs(d.m!)<=d.lower+1e-10);
        if(d.m===0)assert.equal(d.next,expected[(expected.indexOf(k)+1)%expected.length]);
      }
      assert.deepEqual(hits,expected);
    }
  };
  verify("amSeveralZeros",[[-2,2],[-2,4],[0,4],[-4,0,4],[]]);
  verify("amRestrictedStops",[[-4,4],[4],[],[-2,2],[4]]);
  verify("amStationaryWaves",[[6,18],[6,12,18],[3,15],[4,20],[6,12,18]]);
  verify("amStationaryMix",[[2],[1],[2],[0],[0]]);
  assert.equal(stationaryTrial("amRestrictedStops",[2,3,2]).y,null);
  assert.equal(stationaryTrial("amRestrictedStops",[-4,2,2]).m,null);
  for(const k of [0,24])assert.equal(stationaryTrial("amStationaryWaves",[k,2,2]).m,null);
});
