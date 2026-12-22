import test from "node:test";
import assert from "node:assert/strict";
import {trigProblemsDeck as deck} from "../src/lib/public-trig-problems-deck";
import {bridge,fan,observer,pyramid} from "../src/lib/public-trig-problems-tools";
import {projectSolid} from "../src/lib/public-solid-view";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("15.4 links practical right triangles to a 3D section and regular polygons",()=>{
  checkLesson(deck,[
    7,18,[17,15],
    17,"4.03",
    34,"28.1","28.1",
    10,"11.66","43.3",
    24,"15.00",32,"16.5",
    "38.6","42.6",4,
    [30,15],45,22.5,"9.18","11.09","407.3",
    "7.66","277.0","The dodecagon has greater area|The dodecagon has a longer apothem","14.16",
    12,15,12
  ],[1,4,6,9,12,16,19,25,29],[1,3,4,5,6,8,9,10,11,13,14,15,16,18,19,21,22,24,25,26,29,30,31],9);
});

const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-8,a+" vs "+b);
const rad=Math.PI/180;
test("15.4 projections preserve both leaf lengths and heights are measured from eye level",()=>{
  let previous=-1;
  for(let angle=0;angle<=90;angle++){
    const b=bridge([10,angle]);
    near(Math.hypot(b.reach,b.rise),10);
    near(b.gap,40*Math.sin(angle*rad/2)**2);
    assert.ok(b.gap>previous);
    previous=b.gap;
  }
  near(bridge([14,30]).rise,7);
  near(bridge([12,60]).gap,12);
  assert.equal(bridge([10,37]).gap.toFixed(2),"4.03");
  assert.equal(Math.hypot(8,15),17);
  assert.equal(20-Math.sqrt(400-144),4);
  assert.equal((Math.asin(16/34)/rad).toFixed(1),"28.1");
  assert.equal((Math.acos(15/17)/rad).toFixed(1),"28.1");
  assert.equal(Math.sqrt(26**2-10**2),24);
  const a=observer([24,32,1.5]),b=observer([24,32,0]);
  near(a.height-b.height,1.5);
  near(a.distance,24/Math.cos(32*rad));
  near(a.rise,Math.sqrt(a.distance**2-24**2));
  assert.equal(a.rise.toFixed(2),"15.00");
  assert.ok(!assess(deck.fullLesson[12],["15.0"]).correct);
  assert.equal(a.height.toFixed(1),"16.5");
  const length=18/Math.sin(25*rad);
  assert.equal(length.toFixed(1),"42.6");
  assert.equal(Math.sqrt(length**2-18**2).toFixed(1),"38.6");
});

test("15.4 pyramid has two true sections and the spatial edge makes the smaller angle",()=>{
  for(const b of [1,12,100])for(const h of [1,8,100])for(const kind of [0,1]){
    const p=pyramid([b,h,kind]);
    near(p.slant**2,h*h+(kind?2:1)*b*b/4);
    near(p.angle,Math.asin(h/p.slant)/rad);
    for(let a=0;a<360;a+=10){
      const view=projectSolid(p.mesh,a,24);
      assert.ok(view.visible.length);
      for(const point of [...p.mesh.points,p.centre,p.end]){
        const [x,y]=view.point(point).split(",").map(Number);
        assert.ok(x>0&&x<520&&y>0&&y<264);
      }
    }
  }
  const face=pyramid([12,8,0]),edge=pyramid([12,8,1]);
  near(face.slant,10);
  assert.equal(edge.slant.toFixed(2),"11.66");
  assert.equal(edge.angle.toFixed(1),"43.3");
  assert.ok(edge.angle<face.angle);
  near(pyramid([18,12,0]).slant,15);
});

test("15.4 the polygon fan agrees with coordinate areas and inverse side-to-radius calculations",()=>{
  for(let n=3;n<=48;n++){
    const f=fan([n,12,0]);
    const points=Array.from({length:n},(_,i)=>[12*Math.cos(2*i*Math.PI/n),12*Math.sin(2*i*Math.PI/n)]);
    const twice=points.reduce((sum,[x,y],i)=>{
      const [p,q]=points[(i+1)%n];
      return sum+x*q-y*p;
    },0);
    near(f.area,twice/2);
    near(fan([n,f.side,1]).r,12);
    near(Math.hypot(f.a,f.side/2),12);
    near(f.theta*2*n,360);
  }
  assert.equal((12*Math.sqrt(2-Math.SQRT2)).toFixed(2),"9.18");
  assert.equal((6*Math.sqrt(2+Math.SQRT2)).toFixed(2),"11.09");
  assert.equal((288*Math.SQRT2).toFixed(1),"407.3");
  assert.equal(fan([5,9,1]).r.toFixed(2),"7.66");
  assert.equal(fan([10,6,1]).area.toFixed(1),"277.0");
  assert.equal((100*Math.PI-fan([12,10,0]).area).toFixed(2),"14.16");
  assert.deepEqual(deck.fullLesson.filter(c=>c.title.startsWith("Optional enrichment")).map(c=>c.n),[27,28]);
  assert.ok(!deck.hour.includes(27)&&!deck.hour.includes(28));
});
