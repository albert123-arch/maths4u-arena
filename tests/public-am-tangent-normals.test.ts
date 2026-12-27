import assert from "node:assert/strict";
import test from "node:test";
import {amTangentNormalsDeck as deck} from "../src/lib/public-am-tangent-normals-deck";
import {contactTrial,amTangentNormalsLabs} from "../src/lib/public-am-tangent-normals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.5 · contact points, line equations, vertical normals and reverse conditions",()=>{
  checkAdditionalHour(deck,"d1-tangents-normals",21,[
    [3,2],[1,1],4,-3,"The curve crosses its tangent.",[-.5,2.5],[1,0],3,25,"2y = x + 5|x − 2y = −5",
    [2,1],1.5,[-1,1],"x = 0",2,-.5,[-2,2],.5,4,[-2,2],
    [1,-1],-.5,.25,2,[-1,-2],-1,[4,4.5],"1/3",[2,4],[.5,-2]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(6,"-1/2","5/2")&&ok(13,"1","-1")&&ok(20,"2","-2")&&ok(28,"2/6")&&ok(30,"1/2","-2"));
  assert(!ok(28,"0.33333")&&!ok(14,"0")&&!ok(20,"2")&&!ok(6,"1/0","5/2"));
  for(const [n,...a] of [[1,2,3],[2,1,2],[3,2],[4,6],[6,2,1],[7,-1,0],[8,1.5],[9,24],[11,1,2],
    [12,-1.5],[13,0,1],[15,-1],[16,.5],[17,2,3],[18,1.5],[19,2],[20,4,-4],[21,-1,1],[22,.5],
    [23,.5],[24,1],[25,1,-2],[26,0],[27,-.25,4],[28,-3],[29,4,2],[30,-2,.5]])assert(!ok(n,...a.map(String)));
});

test("Every contact lies on both lines and the plotted directions are perpendicular on equal scales",()=>{
  const verify=(d:ReturnType<typeof contactTrial>,f:(x:number)=>number)=>{
    const {a,b,c,m,n,dx,dy}=d,h=1e-6;
    assert(Math.abs(f(a)-b)<1e-9);
    assert(Math.abs((f(a+h)-f(a-h))/(2*h)-m)<1e-6);
    assert(Math.abs(m*a+c-b)<1e-9);
    assert(Math.abs(dx*dx+dy*dy-1)<1e-10&&Math.abs(-dy/dx-m)<1e-9);
    if(n===null){assert.equal(m,0);assert.equal(d.d,null);assert.equal(Math.abs(dy),0);}
    else {
      assert(Math.abs(n*a+d.d!-b)<1e-9);
      assert(Math.abs(n*m+1)<1e-10&&Math.abs(dx/dy-n)<1e-9);
    }
  };
  const models={
    amTangentBuild:[(x:number)=>(x-1)**2+2,(x:number)=>x*(3-x),(x:number)=>x*(x*x-1)+2,
      (x:number)=>x*x+1,(x:number)=>x*(x*x-3)],
    amWaveContacts:[Math.sin,Math.cos,(x:number)=>2*Math.sin(x)*Math.cos(x)],
    amMixedContacts:[(x:number)=>Math.exp(x)**2,(x:number)=>Math.log(3+x),(x:number)=>x*Math.exp(x),
      (x:number)=>1/(3+x),(x:number)=>1-2/(3+x)]
  };
  for(const model of Object.keys(models) as (keyof typeof models)[]){
    const [,lo,hi]=amTangentNormalsLabs[model].fields[0];
    assert.equal(models[model].length,amTangentNormalsLabs[model].fields[1][2]);
    models[model].forEach((f,i)=>{
      for(let k=lo;k<=hi;k++)verify(contactTrial(model,[k,i+1,1,0,2]),f);
    });
  }
});

test("All reverse solutions, the horizontal cases and the exact radian input survive changes of line and zoom",()=>{
  const range=Array.from({length:9},(_,i)=>i-4);
  for(const [curve,target,...roots] of [[1,-3,-.5],[5,9,-2,2],[2,2,.5],[2,-1,2],[1,2,2]]){
    for(const lines of [0,1,2])for(const zoom of [0,1]){
      const states=range.map(k=>contactTrial("amParallelHunt",[k,curve,target,lines,zoom,2]));
      assert.deepEqual(states.filter(d=>d.match).map(d=>d.a),roots);
    }
  }
  const readings=(curve:number)=>range.map(k=>contactTrial("amVerticalNormals",[k,curve,1,0,2]));
  assert.deepEqual(readings(4).filter(d=>d.c===-3).map(d=>d.a),[-2,2]);
  assert.deepEqual(readings(5).filter(d=>d.n===null).map(d=>d.a),[-1,1]);
  assert.deepEqual(readings(2).filter(d=>d.n===null).map(d=>d.a),[1.5]);
  assert.equal(contactTrial("amWaveContacts",[3,3,1,0,2]).report,"Tangent gradient 0 · intercept 1 · vertical normal x = π/4");
});
