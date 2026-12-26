import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amStraightLinesDeck as deck} from "../src/lib/public-am-straight-lines-deck";
import {formData,pairData,systemData,tankData} from "../src/lib/public-am-straight-lines-tools";
import {assess} from "../src/lib/public-number-tools";
import {additionalBook} from "../src/lib/public-additional-lessons";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9,x+" ≠ "+y);
const read=(s:string)=>{const [n,d=1]=s.split("/").map(Number);return n/d};
const typeset=(tex:string)=>katex.renderToString(tex,{strict:"error",throwOnError:true});

test("0606 7.1 · equation skills, exact coordinates, interpretations, order and book route",()=>{
  assert.equal(additionalBook.chapters["7"],"Straight-line graphs");
  assert.equal(additionalBook.chapterStarts.find(x=>x.section==="7.1")?.path,deck.path);
  checkAdditionalHour(deck,"lines-line-equations-intersection",21,[
    [-1.5,5],"4/3,2",[5,-2],"~(-1,3)~|~(2,-1)~","Vertical through ~(-4,0)~",
    -1.5,[1.5,3.5],[-4,-6],"~x=-2~","2/3",5,"~2x-3y=-12~",2,4,[-4,3],
    "It starts with 42 litres.|It loses 3 litres each minute.",[17,5],7,7.5,"No. The calculation gives 14 minutes.",
    9,[3,5],[2,3],[-1.5,2.5],[-3,-4],"-16/7,3/7",11,[-0.5,1],5.25,[-1,2]
  ]);
  const q=deck.fullLesson;
  assert(!assess(q[0],["-3","5"]).correct);
  assert(!assess(q[7],["4","6"]).correct);
  assert(!assess(q[9],["0.67"]).correct);
  assert(!assess(q[23],["5/2","-3/2"]).correct);
  assert.equal(pairData([-2,5,2,-3,0]).line.m,"-2");
  assert(formData([1,-2,0,8,4]).on);
  for(const [n,x,y] of [[22,3,5],[23,2,3],[24,-1.5,2.5],[25,-3,-4],[26,-16/7,3/7],[27,3,-1],[30,-1,2]]){
    const point=systemData(q[n-1].seed).point!;
    near(point[0],x);near(point[1],y);
    if(n===27)near(3*x-2*y,11);
  }
});

test("0606 7.1 · intercepts and signed coefficients, including each axis and degenerate equations",()=>{
  for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-18;c<=18;c++){
    const {line,on,lhs}=formData([a,b,c,-3,4]);
    typeset(line.tex);
    assert.equal(lhs,4*b-3*a);
    assert.equal(on,4*b-3*a===c);
    assert.equal(line.form===null,!a&&!b);
    if(line.form)typeset(line.form);
    if(a)near(a*read(line.ix),c);
    else assert.equal(line.ix,c?"None":"Whole axis");
    if(b){
      near(b*read(line.iy),c);near(b*read(line.m!),-a);
    }else{
      assert.equal(line.m,null);assert.equal(line.iy,c?"None":"Whole axis");
    }
    for(const [x,y] of line.points)near(a*x+b*y,c);
  }
});

test("0606 7.1 · the same line in both directions for every pair of grid positions",()=>{
  for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++)for(let u=-9;u<=9;u++)for(let v=-9;v<=9;v++){
    const a=pairData([x,y,u,v,0]),b=pairData([x,y,u,v,1]);
    near(a.dx,-b.dx);near(a.dy,-b.dy);
    assert.equal(a.line.form,b.line.form);
    assert.equal(a.line.form===null,x===u&&y===v);
    if(x===u){
      assert.equal(a.line.m,null);
      if(y!==v)near(read(a.line.ix),x);
    }else{
      const m=read(a.line.m!),c=read(a.line.iy);
      near(m*x+c,y);near(m*u+c,v);
    }
  }
});

test("0606 7.1 · tank targets stay within time and volume limits, including zero rate",()=>{
  for(let start=0;start<=72;start++)for(let rate=-8;rate<=8;rate++)for(let target=0;target<=100;target++){
    const stop=Math.max(0,start+12*rate);
    const v=tankData([start,rate,12,target]);
    assert.equal(v.reaches,target>=Math.min(start,stop)&&target<=Math.max(start,stop));
    assert.equal(v.all,!rate&&start===target);
    near(start+rate*v.end,stop);
    if(v.reaches&&!v.all){
      near(start+rate*v.time!,target);
      assert(v.time!>=0&&v.time!<=12);
    }
    if(!target)typeset(v.tex);
  }
  for(const start of [0,1,45,72])for(let rate=-8;rate<=8;rate++)for(let t=0;t<=12;t+=0.25){
    const v=tankData([start,rate,t,0]);
    assert.equal(v.valid,t<=v.end);
    if(v.valid)assert(v.trial>=0&&v.trial<=168);
  }
});

test("0606 7.1 · exact intersections verified in both equations, including vertical and identical lines",()=>{
  const coefficients=[-5,-3,-2,-1,0,1,2,3,5];
  for(const a of coefficients)for(const b of coefficients)for(const d of coefficients)for(const e of coefficients){
    for(const [c,f] of [[0,0],[-12,12],[12,12],[-5,-1],[3,4],[a+2*b,d+2*e]]){
      if(Math.abs(c)>12||Math.abs(f)>12)continue;
      const s=systemData([a,b,c,d,e,f]);
      assert.equal(s.valid,!!(a||b)&&!!(d||e));
      if(s.point){
        const [x,y]=s.point;
        near(a*x+b*y,c);near(d*x+e*y,f);
        const [sx,sy]=s.exact!.slice(1,-1).split(", ").map(read);
        near(sx,x);near(sy,y);assert(!s.same);
      }else if(s.valid){
        assert(a*e===b*d);
        const [x,y]=s.first.points[0];
        assert.equal(s.same,Math.abs(d*x+e*y-f)<1e-9);
      }else assert(!s.same);
    }
  }
});
