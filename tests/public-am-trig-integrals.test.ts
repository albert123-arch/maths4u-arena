import assert from "node:assert/strict";
import test from "node:test";
import {amTrigIntegralsDeck as deck} from "../src/lib/public-am-trig-integrals-deck";
import {amTrigIntegralsLabs,trigIntegralGraph,pairIntegral,trigPoint} from "../src/lib/public-am-trig-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
test("0606 14.12b · radian integrals, exact heights and secant intervals",()=>{
  checkAdditionalHour(deck,"int-trigonometric",21,[
    "~-\\cos x+C~",[-3,-1],"5/3",[0,4],"~3\\cos(\\pi/2-3x)+C~|~3\\sin(3x)+C~",[-1,0],[2,-8],"-7/2,1/6",
    "~-3\\sin(\\pi-x)+C~|~-3\\sin x+C~","-4/3","~\\tan x+C~",[3,.25],[3,-.25],"~-2\\pi/3~|~\\pi/3~",
    "No. There is a break at zero.",[-3,2],[3,4],"Change the cosine coefficient to −3.",4,[-4,-5],[4,3],[3,5],1,2,
    [-2,1],"~2\\sin(2x-\\pi/2)-1~",-3,-3,"5/3,1/12",[2,-1]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(3,"10/6")&&ok(8,"-3.5","2/12")&&ok(29,"5/3","2/24"));
  assert(!ok(3,"1.6667")&&!ok(8,"-3.5")&&!ok(29,"5/3","1/0"));
  for(const [n,...a] of [[2,3,5],[3,-5/3],[4,4,0],[6,1,0],[7,2,8],[8,3.5,1/6],[10,4/3],[12,6,.25],[13,-3,-.25],
    [16,3,2],[17,-3,4],[19,-4],[20,-5,-4],[21,2,1],[22,-1,1],[23,-1],[24,5],[25,-2,-5],[27,1],[28,3],
    [29,5/3,.25],[30,2,5]])assert(!ok(n,...a.map(String)));
});

test("Radian traces match the target derivative, skip every pole and lift without changing slope",()=>{
  for(const model of ["amSineIntegral","amCosineIntegral","amSecIntegral"] as const){
    for(let i=1;i<=amTrigIntegralsLabs[model].fields[1][2];i++){
      for(let k=-12;k<=12;k++){
        const d=trigIntegralGraph(model,[k,i,-1,2]),u=(d.a*k+d.b)*Math.PI/12;
        const pole=d.sec&&Math.abs(Math.cos(u))<1e-10;
        assert.equal(d.height===null,pole);assert.equal(d.gradient===null,pole);
        assert.equal(d.gaps.some(x=>Math.abs(x-d.x)<1e-9),pole);
        for(const gap of d.gaps){
          assert.equal(d.fn(gap),null);assert.equal(d.slope(gap),null);
          assert(d.slope(gap-.001)!*d.w>0&&d.slope(gap+.001)!*d.w>0);
        }
        if(pole)continue;
        close(d.gradient!,d.w*(d.kind==="sin"?Math.sin(u):d.kind==="cos"?Math.cos(u):1/Math.cos(u)**2));
        close((d.fn(d.x+1e-6)!-d.fn(d.x-1e-6)!)/2e-6,d.gradient!,1e-6);
        assert(Math.abs(d.height!)<=d.top+1e-8&&Math.abs(d.gradient!)<=d.bottom+1e-8);
        const raised=trigIntegralGraph(model,[k,i,2,2]);
        close(raised.height!-d.height!,3);close(raised.gradient!,d.gradient!);
      }
    }
  }
});

test("A unique pair matches each target and a unique translation fits each point on its branch",()=>{
  for(let i=1;i<=amTrigIntegralsLabs.amPairIntegral.fields[2][2];i++){
    let count=0;
    for(let k=-5;k<=5;k++)for(let j=-5;j<=5;j++){
      const d=pairIntegral([k,j,i,2]);
      const f=(x:number)=>k*Math.cos(d.a*x)+j*Math.sin(d.a*x);
      for(const t of [0,.37,.95])close((f(t+1e-6)-f(t-1e-6))/2e-6,d.cos*Math.cos(d.a*t)+d.sin*Math.sin(d.a*t));
      assert.equal(d.match,d.derivative===d.target);
      if(d.match)count++;
    }
    assert.equal(count,1);
  }
  for(let i=1;i<=amTrigIntegralsLabs.amTrigThroughPoint.fields[1][2];i++){
    let count=0;
    for(let k=-5;k<=5;k++){
      const d=trigPoint([k,i,2]);
      assert.equal(d.height===d.y,k===d.need);
      assert(!d.gaps.some(x=>x>=d.left&&x<=d.right));
      if(d.height===d.y)count++;
      for(let j=0;j<=36;j++){
        const t=d.left+j*(d.right-d.left)/36;
        assert(Math.abs(d.fn(t))<=d.limit);
        close((d.fn(t+1e-5)-d.fn(t-1e-5))/2e-5,d.point(t).m!,1e-5);
      }
    }
    assert.equal(count,1);
  }
});

test("All thirty model seeds use the intended angles, target coefficients and conditions",()=>{
  const v=(n:number)=>deck.fullLesson[n-1].seed;
  const wave=(n:number)=>trigIntegralGraph(n<6||n===28?"amSineIntegral":n<11?"amCosineIntegral":"amSecIntegral",v(n));
  assert.deepEqual([...Array.from({length:15},(_,i)=>i+1),28,29].map(n=>wave(n).coefficient),
    ["-1","-3","5/3","-2","3","1","2","-7/2","-3","2/3","1","3","3","2","2","-3","5/3"]);
  close(wave(1).gradient!,1);close(wave(2).height!,-1);close(wave(4).height!,0);close(wave(4).gradient!,4);
  close(wave(5).gradient!,9);close(wave(6).height!,-1);close(wave(7).gradient!,-8);close(wave(8).height!,0);
  close(wave(9).gradient!,-3);close(wave(10).height!-wave(10).fn(0)!,-4/3);close(wave(11).height!,1);
  assert.equal(wave(12).height,null);close(wave(13).gaps[0],-Math.PI/4);
  close(wave(14).gaps[0],-2*Math.PI/3);close(wave(14).gaps[1],Math.PI/3);
  assert.equal(wave(15).gradient,null);close(wave(29).gaps.find(t=>t>0)!,Math.PI/12);
  for(const [n,k,j] of [[16,-3,2],[17,3,4],[18,-3,-2],[19,-2,-1],[20,5,-4],[21,-2,1]]){
    const d=pairIntegral(v(n));
    assert.equal(d.p,-d.a*k);assert.equal(d.q,d.a*j);
  }
  for(const [n,c,y] of [[22,3,5],[23,1,1],[24,2,2],[25,-2,1],[26,-1,1],[27,-3,-3],[30,2,-1]]){
    const d=trigPoint(v(n));
    close(d.need,c);close(d.result-d.k+c,y);
  }
});
