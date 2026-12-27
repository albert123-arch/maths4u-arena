import assert from "node:assert/strict";
import test from "node:test";
import {amAxisAreasDeck as deck} from "../src/lib/public-am-axis-areas-deck";
import {amAxisAreasLabs,axisAreaTrial,areaPieces,cubicRule,polynomialAreaText} from "../src/lib/public-am-axis-areas-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
function parse(v:string){
  const [n,d=1]=v.replace("−","-").split("/").map(Number);
  return n/d;
}
test("0606 14.13c · contacts, intersections, signs and geometric area",()=>{
  checkAdditionalHour(deck,"int-area-axis",21,[
    [1,3],"Use the integral directly because the curve is non-negative.","The curve crosses at x = 0.|The curve touches at x = 2.",
    [3,1],.5,15,"-32/3,32/3","16/3","32/3","−8 and 8",[3,5],[2,4.5],"2/3,2","8/3",
    "The sign changes at 1.|The total area is ~17/4~.",[.25,.5],"14/3,46/3","4/3,4","3,59/4",[4,9],[4,2],
    [0,4],4,[.5,2],[-3,3],"The internal crossing is at ~\\pi/2~.|The total area is 4.",[2,4],[-2,1],"3,23/3","28/3"
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(7,"-64/6","32/3")&&ok(13,"4/6","2")&&ok(19,"3","14.75")&&ok(30,"56/6"));
  assert(!ok(30,"28/0")&&!ok(7,"-32/3")&&!ok(14,"2.667"));
  for(const [n,...values] of [[1,3,1],[4,3,3],[5,2],[6,9],[7,32/3,32/3],[8,-16/3],[9,-32/3],
    [11,5,3],[12,2,-4.5],[13,2,2/3],[14,0],[16,.25,0],[17,14/3,-6],[18,4/3,4/3],[19,0,59/4],[20,9,4],
    [21,2,4],[22,4,0],[23,0],[24,.5,4],[25,-3,-3],[27,2,-4],[28,1,-2],[29,3,3],[30,20/3]])
    assert(!ok(n,...values.map(String)));
});

test("All polynomial and wave pieces have constant sign, correct contacts and verified quadrature",()=>{
  for(const model of Object.keys(amAxisAreasLabs) as (keyof typeof amAxisAreasLabs)[]){
    for(let i=1;i<=amAxisAreasLabs[model].fields[1][2];i++){
      let prev=0;
      for(let k=0;k<=8;k++){
        const d=axisAreaTrial(model,[k,i,0,2]),folded=axisAreaTrial(model,[k,i,1,2]);
        close(d.area,folded.area);close(d.net,folded.net);close(d.area-d.net,2*d.below);
        assert(d.area>=prev-1e-9&&Math.abs(d.net)<=d.area+1e-9);
        prev=d.area;
        for(const z of d.contacts){
          close(d.f(z),0);
          assert.equal(d.f(z-.01)*d.f(z+.01)>0,d.touches.includes(z));
        }
        for(const {left,right,change} of d.pieces){
          const dx=(right-left)/200;
          let s=0;
          for(let j=0;j<=200;j++){
            const v=d.f(left+j*dx);
            assert(v*Math.sign(change)>=-1e-8);
            s+=v*(j===0||j===200?1:j%2?4:2);
          }
          close(change,s*dx/3,1e-7);
        }
        if(!d.wave)for(const x of [d.area,d.net,d.above,d.below])close(parse(polynomialAreaText(x)),x);
      }
    }
  }
  const p=cubicRule([-1,0,1]);
  const d=areaPieces(p.primitive,-2,3,[-1,1]);
  close(d.area,28/3);close(d.net,20/3);
});

test("All probes and full intervals correspond to the thirty questions",()=>{
  const data=(n:number)=>{
    const c=deck.fullLesson[n-1];
    return axisAreaTrial(c.model as keyof typeof amAxisAreasLabs,c.seed);
  };
  assert.deepEqual([1,2,3,4,5,28].map(n=>data(n).side),["crossing","touch","touch","crossing","crossing","crossing"]);
  assert.deepEqual([1,2,3,4,5,28].map(n=>data(n).contacts),[[1,3],[-1],[0,2],[-2,0,2],[.5,2],[-2,1]]);
  for(const [n,p,q] of [[6,15,0],[7,0,32/3],[8,0,16/3],[9,32/3,0],[10,0,8],[11,4,1],
    [12,2,4.5],[13,4/3,2/3],[14,4/3,4/3],[15,4,.25],[16,.25,.25],[17,14/3,32/3],
    [18,8/3,4/3],[19,27/4,8],[20,4,9],[21,8,2],[22,2,2],[23,2,2],[24,1,1],[25,0,3],
    [26,2,2],[27,2,4],[29,16/3,7/3],[30,8,4/3]]){
    const d=data(n);close(d.x,d.b);close(d.above,p);close(d.below,q);
  }
});
