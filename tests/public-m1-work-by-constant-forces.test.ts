import assert from "node:assert/strict";
import test from "node:test";
import {m1WorkByForcesDeck as deck} from "../src/lib/public-m1-work-by-constant-forces-deck";
import {workTrial,m1WorkByForcesLabs,type M1WorkByForcesModel} from "../src/lib/public-m1-work-by-constant-forces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 5.1 · distinguish displacement, distance and height in signed work",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_energy_work_done",21,[
    60,-120,0,"Its point of application does not move",160,25,50,4,120,"400 J",
    -45,[0,120],12,-47,7,-120,[-4,200],72,[-90,-20],"The normal reaction",
    [240,160],-30,[-270,0],10,24,32,20,"24/5",[70,-68],140
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"120/2")&&ok(28,"4.8")&&ok(29,"140/2","-136/2"));
  assert(!ok(1,"120")&&!ok(2,"120")&&!ok(3,"540")&&!ok(5,"320")&&!ok(6,"400")&&!ok(7,"25"));
  assert(!ok(8,"0.004")&&!ok(9,"60")&&!ok(11,"45")&&!ok(12,"0","-120")&&!ok(13,"0.012")&&!ok(14,"-88"));
  assert(!ok(15,"19")&&!ok(16,"120")&&!ok(17,"4","-200")&&!ok(18,"-72")&&!ok(19,"-150","-12"));
  assert(!ok(21,"160","240")&&!ok(22,"60")&&!ok(23,"270","0")&&!ok(24,"25")&&!ok(25,"16"));
  assert(!ok(26,"152")&&!ok(27,"12")&&!ok(28,"4800")&&!ok(29,"70","-28")&&!ok(30,"-260"));
});

test("9709 M1 5.1 · recombine opposing legs, slope components and signed projections",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1WorkByForcesLabs) as M1WorkByForcesModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=workTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1WorkByForcesLabs[key].result(values),d.report);
      const projected=d.force*Math.sin((90-d.theta)*Math.PI/180);
      if(d.hill){
        near(d.W,(j?1:-1)*d.mass*10*d.grade*d.length);
        near(d.W,-workTrial(key,[n,i,1-j,2]).W);
      }else{
        near(d.W,(projected-d.R)*d.length+d.R*(-d.returning));
        if(d.route){
          near(d.net+d.travel,2*d.length);assert(d.W<0);
          if(n===12){near(d.net,0);near(d.W,-2*d.R*d.length)}
        }
      }
      if(d.angle)near(d.W,-workTrial(key,[12-n,i,j,2]).W);
      assert.equal(d.sign,Math.abs(d.W)<1e-8?"Zero":d.W<0?"Negative":"Positive");
    }
  }
});
