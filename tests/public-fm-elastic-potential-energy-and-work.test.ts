import assert from "node:assert/strict";
import test from "node:test";
import {fmElasticWorkDeck as deck} from "../src/lib/public-fm-elastic-potential-energy-and-work-deck";
import {workTrial,fmElasticWorkLabs,type FMElasticWorkModel} from "../src/lib/public-fm-elastic-potential-energy-and-work-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.4 · Elastic potential energy and work",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_energy",21,[
    9,"5/2","24,48/5",40,9,"8/5","24/5","-108/5,108/5","~ka(b-a)~","6/5",
    0,"8/5",0,"12/5","4,36/5","16/5",4,"32/5,0","15/2","8/5",
    -8,"2/5","5,-3","4/5","32/5",32,6,40,10,"32/5,-32/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2.5")&&ok(8,"-21.6","21.6")&&ok(19,"7.5")&&ok(30,"6.4","-6.4"));
  assert(!ok(2,"5")&&!ok(7,"1.6")&&!ok(8,"21.6","-21.6")&&!ok(11,"6.4")&&!ok(23,"5","13")&&!ok(24,"0"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.4 · integrate the piecewise applied force over each interval",()=>{
  for(const key of Object.keys(fmElasticWorkLabs) as FMElasticWorkModel[]){
    const lab=fmElasticWorkLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=workTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const a=d.initial,b=d.current,s=Math.sign(step-a.step);
      let integral=0;
      for(let z=a.step;z!==step;z+=s){
        const p=d.read(z),q=d.read(z+s);
        integral+=(q.x-p.x)*(p.F+q.F)/2;
      }
      close(d.work,integral);close(d.elastic+d.work+d.W*(b.x-a.x),0);
      close(b.V,b.E+b.G);assert(b.E>=0);
      if(d.cross&&b.x<0)close(b.E,d.spring?d.k*b.x**2/2:0);
      if(d.pair)close(b.E,10*Math.max(0,d.h+b.x)**2+d.second*Math.max(0,d.h-b.x)**2/2);
      if(d.lower)close(b.G,-d.W*b.x);
    }
  }

});
