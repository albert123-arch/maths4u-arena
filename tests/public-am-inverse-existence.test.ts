import assert from "node:assert/strict";
import test from "node:test";
import {amInverseExistenceDeck as deck} from "../src/lib/public-am-inverse-existence-deck";
import {inverseExistence,existenceDrag} from "../src/lib/public-am-inverse-existence-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.5 · unique recovery requires every reached height to have one input",()=>{
  checkAdditionalHour(deck,"functions-restricted-inverses",21,[
    [1,3],"Inputs 1 and 3 share output 3.",3,"1|3",3,
    [-2,2],"At height 0 the inputs −1 and 1 both occur.","−2 is outside the range.",-1,"~f(x)=x^3~|~f(x)=2-x~",
    [-1,5],[-2,0],"Both −2 and 0 give 1, so 1 would reverse to two inputs.","~(-1,3)~|~(0,2)~",[-1,1,0],
    "~[-1,1]~|~[1,3]~|~[0,1]~",-2,[1,3],[-1,1],-1,"The inverse exists and sends 0 to 1.",
    [0,180,360],[30,150],-30,"~[0,\\pi]~|~[\\pi,2\\pi]~|~[0,\\pi/2]~",[60,300],
    "No, because 60° and 120° have the same image.",2,[0,4],"Both −60° and 60° give one half, so reversal is ambiguous."
  ]);
  const ok=(n:number,...z:string[])=>assess(deck.fullLesson[n-1],z).correct;
  assert(ok(1,"3","1")&&ok(22,"180","360","0")&&ok(24,"-60/2"));
  for(const [n,...a] of [[1,1,1],[3,4],[5,1],[6,2],[9,1],[11,3,5],[12,0,2],[15,-1,0,1],
    [17,0],[18,3,1],[19,1],[20,0],[22,0,180],[23,30,330],[24,330],[26,300,60],[28,4],[29,-1,1]]){
    assert(!ok(n,...a.map(String)));
  }
});

test("A return arrow from an unused target is never required",()=>{
  for(let card=0;card<4;card++)for(let drop=0;drop<=4;drop++)for(let y=1;y<=4;y++)for(const back of [0,1]){
    const d=inverseExistence("amUndoBubbles",[card,drop,y,back,2]);
    assert(d.kind==="arrows");
    const pairs=d.inputs.map(x=>[x,d.rule[x-1]]);
    assert.deepEqual(d.matches,pairs.filter(p=>p[1]===y).map(p=>p[0]));
    assert.equal(d.ok,pairs.length===new Set(pairs.map(p=>p[1])).size);
    assert.equal(existenceDrag(d,356,89+(y-1)*66),y);
    assert.equal(d.images.includes(y),!!d.matches.length);
  }
});

test("Horizontal intersections and the single pair that blocks a reverse",()=>{
  for(let card=0;card<6;card++)for(let level=-3;level<=3;level++){
    const d=inverseExistence("amHorizontalTest",[card,level,2]);
    assert(d.kind==="plot");
    assert.equal(d.ok,[true,true,false,false,true,false][card]);
    assert.equal(d.segment,card===5&&level===1);
    for(const x of d.matches)assert(x>=-2&&x<=2&&Math.abs(d.f(x)-level)<1e-9);
    const counts=[[0,0,1,1,1,1,1],[0,0,0,1,1,1,1],[0,0,0,1,2,2,0],
      [0,0,1,2,2,2,2],[1,1,1,1,1,1,1],[0,0,0,0,0,0,0]];
    assert.equal(d.matches.length,counts[card][level+3]);
    assert.equal(existenceDrag(d,226,188-106*level/d.top),level);
  }
  for(const h of [-1,0,1])for(const k of [-1,0,1])for(const a of [0,1])for(const gap of [0,1,2]){
    const d=inverseExistence("amFindPair",[a,h,k,gap,2]);
    assert(d.kind==="plot"&&!d.ok);
    assert.deepEqual(d.matches,gap?[h-gap,h+gap]:[h]);
    assert.equal(d.level,(a?gap:gap*gap)+k);
    assert.equal(existenceDrag(d,226-gap*84,200),gap);
  }
});

test("Both monotone branches and the one-point restriction have inverses",()=>{
  for(const h of [-1,0,1])for(const l of [0,1,2])for(const r of [0,1,2])for(let y=0;y<=4;y++){
    const d=inverseExistence("amTrimDomain",[h,l,r,y,2]);
    assert(d.kind==="plot");
    const grid=Array.from({length:(r+l)*2+1},(_,i)=>h-l+i/2).map(t=>(t-h)**2);
    assert.equal(d.ok,new Set(grid).size===grid.length);
    assert.equal(d.matches.length,y===0?1:Number(l*l>=y)+Number(r*r>=y));
    assert.equal(existenceDrag(d,160,82+(6-y)*26.5),y);
  }
});

test("Peaks at endpoints are allowed, opposite sides of an interior peak are ambiguous",()=>{
  for(const cos of [0,1])for(let card=0;card<7;card++)for(let k=-2;k<=2;k++)for(const rad of [0,1]){
    const d=inverseExistence("amRestrictWave",[cos,card,k,rad,2]);
    assert(d.kind==="plot");
    const xs=Array.from({length:d.hi-d.lo+1},(_,i)=>d.lo+i);
    const ys=xs.map(x=>Math.round(Math.sin((x+90*cos)*Math.PI/180)*1e9)/1e9);
    assert.equal(d.ok,ys.length===new Set(ys).size);
    assert.deepEqual(d.matches,xs.filter((_,i)=>ys[i]===k/2));
    assert.equal(existenceDrag(d,168,188-53*k),k);
  }
});
