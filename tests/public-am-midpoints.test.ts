import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amMidpointsDeck as deck} from "../src/lib/public-am-midpoints-deck";
import {endpointTrial,fixedReach,lengthTex,segmentMeasure,triangleAxis} from "../src/lib/public-am-midpoints-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9,a+" ≠ "+b);
const typeset=(tex:string)=>katex.renderToString(tex,{strict:"error",throwOnError:true});

test("0606 7.3a · complete hour, exact values, set order and independent geometry",()=>{
  checkAdditionalHour(deck,"lines-distance-midpoint-gradient",21,[
    10,"~4\\sqrt5~","~AB=AC~",8,500,[-1.5,-0.5],[9,-4],[-5,6],6,52,[-2,6],[-9,15],3,0,
    "~-1-2\\sqrt3~|~-1+2\\sqrt3~",2,1,"~3x+2y=6~",-2,[2,0],-2,"~AB~",[-3,-5],8,5,
    "C lies on AB, so the area is zero.",[1,3],13,[-7,8],"4/3"
  ]);
  const q=deck.fullLesson;
  assert(!assess(q[0],["100"]).correct);
  assert(!assess(q[9],["26"]).correct);
  assert(!assess(q[10],["6","6"]).correct);
  assert(!assess(q[14],["~-1+2\\sqrt3~"]).correct);
  assert(!assess(q[24],["-3"]).correct);
  assert(!assess(q[29],["1.33"]).correct);
  assert.deepEqual(endpointTrial(q[6].seed).end,[9,-4]);
  assert.deepEqual(endpointTrial(q[7].seed).end,[-5,6]);
  assert.deepEqual(endpointTrial(q[28].seed).end,[-7,8]);
  const {mid}=segmentMeasure([-3,1,6,7,0,1]);
  near(mid[1],2*mid[0]+1);
  assert.deepEqual(fixedReach(q[10].seed).points,[[-2,2],[6,2]]);
  assert.deepEqual(fixedReach(q[11].seed).points,[[-9,-9],[-9,15]]);
  assert.deepEqual(fixedReach(q[12].seed).points,[[3,-2]]);
  assert.equal(fixedReach(q[13].seed).points.length,0);
  for(const [n,x,y] of [[17,1,5],[18,0,3],[19,0,-2],[20,2,0],[21,-2,1],[23,-3,4],[27,1,3],[30,0,4/3]]){
    const {a,b,line}=triangleAxis(q[n-1].seed);
    near(line.a*x+line.b*y,line.c);
    near(Math.hypot(a[0]-x,a[1]-y),Math.hypot(b[0]-x,b[1]-y));
  }
  assert(!triangleAxis(q[25].seed).symmetry);
});

test("0606 7.3a · lengths, signed changes, alternate corners and fully simplified radicals",()=>{
  for(let n=0;n<=648;n++){
    const tex=lengthTex(n);
    typeset(tex);
    const match=tex.match(/^(\d*)\\sqrt\{(\d+)\}$/);
    if(match){
      const r=Number(match[2]);
      assert(r>1);
      assert.equal(Number(match[1]||1)**2*r,n);
      for(let i=2;i*i<=r;i++)assert.notEqual(r%(i*i),0);
    }else assert.equal(Number(tex)**2,n);
  }
  for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++)for(let u=-9;u<=9;u++)for(let v=-9;v<=9;v++){
    const a=segmentMeasure([x,y,u,v,0,0]),b=segmentMeasure([x,y,u,v,1,1]);
    near(a.square,Math.hypot(x-u,y-v)**2);
    assert.equal(a.tex,b.tex);
    near(2*a.mid[0],x+u);near(2*a.mid[1],y+v);
    assert(a.corner[0]===u&&a.corner[1]===y&&b.corner[0]===x&&b.corner[1]===v);
  }
});

test("0606 7.3a · half-integer midpoint targets and all quarter steps, including zero displacement",()=>{
  for(const x of [-9,-3,0,5,9])for(const y of [-9,-3,0,5,9])for(let u=-6;u<=6;u+=0.5)for(let v=-6;v<=6;v+=0.5){
    for(let t=0;t<=3;t+=0.25){
      const s=endpointTrial([x,y,u,v,t]);
      assert.equal(s.end[0]+x,2*u);assert.equal(s.end[1]+y,2*v);
      assert.equal(s.correct,s.candidate[0]===s.end[0]&&s.candidate[1]===s.end[1]);
      near(s.actual[0],(x+s.candidate[0])/2);near(s.actual[1],(y+s.candidate[1])/2);
    }
  }
});

test("0606 7.3a · circle intersections, tangency and no real point in both orientations",()=>{
  for(const x of [-6,0,6])for(const y of [-6,0,6])for(let r=1;r<=13;r++)for(const vertical of [0,1]){
    for(let gap=-14;gap<=14;gap++){
      const v=fixedReach([x,y,r,vertical,gap]);
      const count=Math.abs(gap)>r?0:Math.abs(gap)===r?1:2;
      assert.equal(v.points.length,count);
      assert.equal(v.solution===null,count===0);
      if(x===y){typeset(v.tex);if(v.solution)typeset(v.solution)}
      for(const [u,w] of v.points){
        near(Math.hypot(u-x,w-y),r);
        near(vertical?u:w,(vertical?x:y)+gap);
      }
      if(count===2)near(v.points[0][vertical]+v.points[1][vertical],2*(vertical?y:x));
    }
  }
});

test("0606 7.3a · reflection exchanges distances and detects a genuine isosceles triangle",()=>{
  const ns=[-8,-1,0,2,8];
  for(const x of ns)for(const y of ns)for(const u of ns)for(const v of ns)for(const h of ns)for(const k of ns){
    for(let side=0;side<3;side++){
      const t=triangleAxis([x,y,u,v,h,k,side,1]);
      const area=Math.abs(x*(v-k)+u*(k-y)+h*(y-v));
      near(t.area2,area);
      assert.equal(t.symmetry,area!==0&&t.left===t.right);
      if(!t.valid){assert(!t.image&&!t.line.form);continue}
      const [px,py]=t.p,[ix,iy]=t.image!;
      near(Math.hypot(ix-t.a[0],iy-t.a[1])**2,t.right);
      near(Math.hypot(ix-t.b[0],iy-t.b[1])**2,t.left);
      near(t.line.a*(ix+px)+t.line.b*(iy+py),2*t.line.c);
      assert.equal(Math.hypot(ix-px,iy-py)<1e-9,t.left===t.right);
      if(!side&&h===0&&k===0)typeset(t.line.form!);
    }
  }
});
