import assert from "node:assert/strict";
import test from "node:test";
import {fmNonlinearDragDeck as deck} from "../src/lib/public-fm-quadratic-resistance-and-nonlinear-models-deck";
import {nonlinearTrial,fmNonlinearDragLabs,type FMNonlinearDragModel} from "../src/lib/public-fm-quadratic-resistance-and-nonlinear-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.5 · Quadratic Resistance and Nonlinear Models",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_nonlinear",21,[
    8,1,"1/2,-2",8,"Its speed tends to zero and its distance grows without bound",4,"-1/3","1/2","33/5",24,
    "~-10-0.1v^2~","1/4","1/2",20,"-15/2","~\\tfrac12\\,dw/dx~",5,"29/2",10,"2/5",
    "16,-8","1/4",2,"2/3",2,"25/9",-9,"1/2",0,"50,5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0.5","-2")&&ok(9,"6.6")&&ok(15,"-7.5")&&ok(18,"14.5"));
  assert(!ok(1,"-8")&&!ok(3,"0.5","2")&&!ok(7,"1/3")&&!ok(15,"-12.5")&&!ok(21,"16","8")&&!ok(30,"5","50"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.5 · check sign changes and integral branches for nonlinear drag",()=>{
  for(const key of Object.keys(fmNonlinearDragLabs) as FMNonlinearDragModel[]){
    const lab=fmNonlinearDragLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=nonlinearTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.duration>0&&d.mass>0);
      for(let h=0;h<=64;h++){
        const p=d.at(h/4);
        close(p.F,d.mass*p.a);
        assert(Number.isFinite(p.x+p.v+p.a));
        if(h===0||h===64||h===4*(d.event??-1))continue;
        const delta=1e-5;
        const left=d.read(p.t-delta),right=d.read(p.t+delta);
        assert(Math.abs((right.x-left.x)/(2*delta)-p.v)<1e-5);
        assert(Math.abs((right.v-left.v)/(2*delta)-p.a)<1e-5);
      }
      close(d.at(0).v,d.u);close(d.at(0).x,0);
      for(let n=0;n<=16;n++){
        const p=d.at(n);
        close(p.F,d.D-d.k*p.v*Math.abs(p.v));
        if(d.fall)close(p.v*p.v,d.V**2+(d.u**2-d.V**2)*Math.exp(-2*d.k*p.x/d.mass));
        if(d.coast)assert(p.v*p.F<0);
        if(key==="fmNonlinearDragDrive")assert((d.u-d.V)*(p.v-d.V)>0);
      }
      if(d.rise||d.brake){
        close(d.read(d.boundary).v,0);
        close(d.read(d.boundary).x,d.mass/(2*d.k)*Math.log1p(d.k*d.u**2/Math.abs(d.D)));
      }
      if(d.rise)assert(d.at(16).v<0);
      if(d.coast)close(d.at(8).v,d.u/2);
    }
  }

});
