import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amLogGraphsDeck as d} from "../src/lib/public-am-log-graphs-deck";
import {logGraphData} from "../src/lib/public-am-log-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9,x+" ≠ "+y);
const rational=(s:string)=>{
  const [n,d=1]=s.replace("−","-").split("/").map(Number);
  return n/d;
};
const coefficients=()=>{
  const rows:number[][]=[];
  for(const a of [-4,-3,-2,-1,1,2,3,4])for(let b=-5;b<=5;b++)for(const k of [-3,-2,-1,1,2,3]){
    rows.push([Math.abs(a),Number(a<0),b,Math.abs(k),Number(k<0)]);
  }
  return rows;
};

test("0606 6.1c · 30 exact or rounded answers, all selections and timed route",()=>{
  const allowed=[-3,-2,-1,0,1,2,3].filter(x=>3-2*x>0);
  const recover=(h:number,r:number)=>[Math.round(1/(r-h)),Math.round(h/(h-r))];
  checkAdditionalHour(d,"logs-log-graphs",21,[
    [0,1],"3 units right",[-4,-3],0.5,"Undefined at 2 and zero at 3",
    "~x>5/2~","~x<4/3~","~x<-3/2~","~-1/4~|~0~|~2~",allowed.length,[-0.5,-0.25],
    "Only ~(1,0)~","~-3\\ln 2~",Math.log(5).toFixed(4),"~((e+2)/3,2)~","~((4-1/e)/2,3)~",
    "It decreases.|Its range is all real numbers.","It increases without bound.","~3/2<x<2~","~(e-1)/2~","~3+1/e~",1,
    recover(1,1.5),recover(1,2/3),-2,"~-2\\ln 3\\leq y\\leq0~","~y=-\\ln(-2x-2)~",
    [0.25,0],"Positive",(3-1/Math.E).toFixed(3)
  ]);
  assert(!assess(d.fullLesson[13],["1.60944"]).correct);
  assert(!assess(d.fullLesson[29],["2.6321"]).correct);
});

test("0606 6.1c · domain, signed separation, direction, intercepts and trial heights",()=>{
  for(const seed of coefficients()){
    const [m,reverse,b,size,flip]=seed,a=reverse?-m:m,k=flip?-size:size;
    const t=logGraphData("amLogGate",[...seed,0]);
    katex.renderToString(t.formula,{throwOnError:true,strict:"error"});
    near(a*rational(t.boundary)+b,0);
    near(a*rational(t.zero)+b,1);
    near(1/(t.root-t.h),a);
    near(t.f(t.root)!,0);
    assert.equal(t.f(t.h),null);
    assert.equal(t.intercept===null,b<=0);
    if(b>0)near(t.intercept!,k*Math.log(b));
    const xs=[(1-b)/a,(Math.E-b)/a].sort((u,v)=>u-v);
    assert.equal(t.increasing,t.f(xs[0])!<t.f(xs[1])!);
    assert.equal(t.increasing,Math.sign(a)===Math.sign(k));
    for(let x=-6;x<=6;x+=0.25){
      const valid=a>0?x>t.h:x<t.h;
      const y=t.f(x);
      assert.equal(y!==null,valid);
      if(y!==null)near(Math.exp(y/k),a*x+b);
    }
  }
});

test("0606 6.1c · all input mappings and levels on either side of the boundary",()=>{
  for(const seed of coefficients()){
    for(const height of [-1,0,1])for(const compare of [0,1]){
      const t=logGraphData("amLogPoints",[...seed,height,compare]);
      near(t.u,Math.E**height);
      near(t.x*t.a+t.b,t.u);
      near(t.y!,t.k*height);
      near(t.f(t.x)!,t.y!);
      assert.equal(Boolean(t.original),Boolean(compare));
      assert(t.X(t.u)>=40&&t.X(t.u)<=415);
    }
    for(let y=-2;y<=2;y+=0.5){
      const t=logGraphData("amLogLevel",[...seed,y]);
      near(t.k*Math.log(t.a*t.x+t.b),y);
      assert(t.a>0?t.x>t.h:t.x<t.h);
      assert(t.X(t.x)>=40&&t.X(t.x)<=415&&t.Y(y)>=21&&t.Y(y)<=231);
      assert(!/NaN|Infinity/.test(t.curve));
    }
  }
});

test("0606 6.1c · every initial coefficient triple and special mapped point",()=>{
  const expected=[
    [1,0,1],[1,-3,1],[1,4,1],[2,0,1],[1,-2,1],
    [2,-5,1],[-3,4,1],[-2,-3,-1],[3,1,3],[-2,3,1],[-4,-1,1],
    [3,-2,2],[1,2,-3],[-2,5,1],[3,-2,2],[-2,4,-3],
    [3,-1,-2],[-1,2,-1],[-2,4,1],[2,1,1],[1,-3,2],[-2,5,-1],
    [2,-2,1],[-3,3,1],[2,1,-2],[1,1,-2],[-2,-2,-1],
    [-4,1,3],[2,-3,-1],[-1,3,2]
  ];
  const models=d.fullLesson.map(({model,seed},i)=>{
    if(model!=="amLogGate"&&model!=="amLogPoints"&&model!=="amLogLevel")assert.fail(model);
    const view=logGraphData(model,seed);
    assert.deepEqual([view.a,view.b,view.k],expected[i]);
    return view;
  });
  near(models[14].x,(Math.E+2)/3);
  near(models[15].x,(4-1/Math.E)/2);
  assert(models[17].f(1.99)!>models[17].f(1.75)!);
  near(models[19].x,(Math.E-1)/2);
  near(models[20].x,3+1/Math.E);
  near(models[25].f(0)!,0);
  near(models[25].f(2)!,-2*Math.log(3));
  assert(models[28].y!>0);
  near(models[29].x,3-1/Math.E);
});
