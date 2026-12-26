import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amParallelsDeck as deck} from "../src/lib/public-am-parallels-deck";
import {bisectorData,constructData,directionData,familyData} from "../src/lib/public-am-parallels-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9,a+" ≠ "+b);
const read=(s:string)=>{const [n,d=1]=s.split("/").map(Number);return n/d};
const typeset=(tex:string)=>katex.renderToString(tex,{strict:"error",throwOnError:true});

test("0606 7.2 · independent answers, equations, ordering, book link and full hour",()=>{
  checkAdditionalHour(deck,"lines-parallel-perpendicular",21,[
    "~4x-6y=-3~","The same line","-3/5",-3,"Distinct parallel lines",[-3,4],"5/3","Perpendicular lines","~x=-3~",
    -1.5,11,-7,"The only line of that gradient is the given line.",10,"~x=-5~","1/4,-3",-14,[5,-3],"~y=3~",
    "6/5,7/5",[2,1],[-2,5],"~x=-1~","It is perpendicular but misses the midpoint.","-3/2",[2,0],[-1,4],6,3,"2/3"
  ]);
  const q=deck.fullLesson;
  assert(!assess(q[0],["~4x-6y=12~"]).correct);
  assert(!assess(q[5],["3","-4"]).correct);
  assert(!assess(q[19],["1.2","1.39"]).correct);
  assert(!assess(q[29],["0.667"]).correct);
  for(const [n,k] of [[4,-3],[28,6]]){
    assert.equal(familyData([k,...q[n-1].seed.slice(1)]).relation,"Distinct parallel lines");
  }
  const build=(n:number)=>constructData(q[n-1].seed);
  assert.equal(build(11).second.iy,"11");
  assert.equal(build(12).second.c,-7);
  assert(build(13).same);
  assert.equal(build(14).second.ix,"10");
  assert.equal(build(17).second.c,-14);
  assert.equal(build(18).exact,"(5, -3)");
  assert.equal(build(20).exact,"(6/5, 7/5)");
  for(const [n,x,y] of [[25,0,-1.5],[26,2,0],[30,2/3,0]]){
    const {a,b,line}=bisectorData(q[n-1].seed);
    near(line.a*x+line.b*y,line.c);
    near(Math.hypot(x-a[0],y-a[1]),Math.hypot(x-b[0],y-b[1]));
  }
  assert.deepEqual(bisectorData(q[25].seed).probe,[2,0]);
  const [u,v]=directionData(q[26].seed).end;
  assert.deepEqual([u+1,v],[-1,4]);
});

test("0606 7.2 · distinct parallels, equivalent equations, axes and rotating the second line",()=>{
  const ns=[-6,-3,-1,0,1,3,6];
  for(const a of ns)for(const b of ns)for(const u of ns)for(const v of ns){
    for(const [c,w] of [[0,0],[3,-6],[-12,12]])for(const mode of [0,1,2]){
      const s=familyData([a,b,c,u,v,w,mode]);
      const [d,e]=mode===2?[-v,u]:[u,v];
      if(!a&&!b||!u&&!v){
        assert(!s.valid&&!s.perpendicular);continue;
      }
      assert(s.valid);
      const parallel=a*e===b*d;
      const perpendicular=b&&e?Math.abs((-a/b)*(-d/e)+1)<1e-10:(!a||!d);
      assert.equal(s.perpendicular,perpendicular);
      if(b&&e)near(read(s.product!),a*d/(b*e));
      else assert.equal(s.product,null);
      if(parallel){
        const [x,y]=s.first.points[0];
        assert.equal(s.same,Math.abs(d*x+e*y-(mode===1?0:w))<1e-10);
        assert.equal(s.relation,s.same?"Same line":"Distinct parallel lines");
      }else{
        const [x,y]=s.point!;
        near(a*x+b*y,mode===1?0:c);near(d*x+e*y,mode===1?0:w);
        assert.equal(s.relation,perpendicular?"Perpendicular lines":"Other intersection");
      }
    }
  }
});

test("0606 7.2 · every quarter turn preserves length and has the correct orientation",()=>{
  for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let k=0;k<4;k++){
    const s=directionData([x,y,k]),[u,v]=s.end;
    const length2=x*x+y*y;
    assert.equal(s.valid,length2>0);
    assert.equal(s.right,!!length2&&k%2===1);
    near(u*u+v*v,length2);
    near(x*u+y*v,length2*Math.cos(k*Math.PI/2));
    near(x*v-y*u,length2*Math.sin(k*Math.PI/2));
    if(u)near(read(s.after),v/u);
    else assert.equal(s.after,v?"Vertical":"No direction");
  }
});

test("0606 7.2 · the line through P, coincident exceptions and the exact foot of a perpendicular",()=>{
  const coords=[-6,-2,0,3,6];
  for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)for(const c of [-12,-3,0,1,12]){
    for(const x of coords)for(const y of coords)for(const mode of [0,1]){
      const s=constructData([a,b,c,x,y,mode]);
      if(!a&&!b){assert(!s.valid);continue}
      const {a:d,b:e,c:f}=s.second;
      near(d*x+e*y,f);
      if(mode){
        near(a*d+b*e,0);
        const [fx,fy]=s.point!;
        near(a*fx+b*fy,c);near(d*fx+e*fy,f);
        const ratio=(a*x+b*y-c)/(a*a+b*b);
        near(fx,x-ratio*a);near(fy,y-ratio*b);
      }else{
        assert.equal(s.point,null);
        assert.equal(s.same,a*x+b*y===c);
        near(a*e,b*d);
      }
      if(x===-2&&y===3)typeset(s.second.form!);
    }
  }
});

test("0606 7.2 · moving the foot and the probe preserves the right angle and detects equidistance",()=>{
  const coords=[-6,-3,0,2,6];
  for(const x of coords)for(const y of coords)for(const u of coords)for(const v of coords){
    for(let k=0;k<=4;k++)for(let h=-4;h<=4;h++){
      const s=bisectorData([x,y,u,v,k,h]);
      if(x===u&&y===v){assert(!s.valid&&!s.bisects);continue}
      const [fx,fy]=s.foot,[px,py]=s.probe;
      near((u-x)*(px-fx)+(v-y)*(py-fy),0);
      near(s.line.a*px+s.line.b*py,s.line.c);
      const left=(px-x)**2+(py-y)**2,right=(px-u)**2+(py-v)**2;
      near(read(s.left),left);near(read(s.right),right);
      assert.equal(s.bisects,left===right);
      if(s.bisects){near(2*fx,x+u);near(2*fy,y+v)}
      if(!h&&k===2)typeset(s.line.form!);
    }
  }
});
