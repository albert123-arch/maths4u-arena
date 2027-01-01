import assert from "node:assert/strict";
import test from "node:test";
import {fmElasticFrictionDeck as deck} from "../src/lib/public-fm-elastic-motion-with-friction-deck";
import {frictionTrial,fmElasticFrictionLabs,type FMElasticFrictionModel} from "../src/lib/public-fm-elastic-motion-with-friction-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.6 · Elastic motion with friction",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_friction",21,[
    0,"6,8","1/5",1,"6/5","~-Fs~","3/10","2/5,3/10","2/5",8,
    "18/5","6/5","12/25","8/5","3/10",16,8,"1/4","2/5",4,
    "Downhill against travel",5,"4/5,2/5","1/5","7/5","8/35",4,"2/5","32/25,12/25",3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0.2")&&ok(5,"1.2")&&ok(8,"0.4","0.3")&&ok(29,"1.28","0.48"));
  assert(!ok(2,"8","8")&&!ok(9,"0.3")&&!ok(13,"1.28")&&!ok(20,"-4")&&!ok(27,"8")&&!ok(30,"5"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.6 · retest static friction at each stop and change law at slackness",()=>{
  for(const key of Object.keys(fmElasticFrictionLabs) as FMElasticFrictionModel[]){
    const lab=fmElasticFrictionLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[5,i,j,2],d=frictionTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.F,d.R*d.mu);close(d.R**2+d.G**2,(10*d.m)**2);
      for(let n=0;n<=16;n++){
        const p=frictionTrial(key,[n,i,j,2]);
        const z=p.p;
        assert(Math.abs(z.friction)<=p.F+1e-9);
        close(z.drive+z.friction,z.a*p.m);
        if(z.staticOK)close(z.a,0);
        else close(Math.abs(z.friction),p.F);
        if(p.hold){
          assert.equal(z.staticOK,p.k*p.x0<=p.F+1e-8);
        }else{
          close(z.loss,p.F*z.s);
          assert(z.x> -2);
          close(z.T,Math.max(0,p.k*z.x));
          close(z.kinetic+z.loss+z.T*z.T/(2*p.k),p.k*p.x0*p.x0/2+p.G*(z.x-p.x0));
          if(n===16)close(z.kinetic,0);
          else {close(z.friction,-p.dir*p.F);if(n>0)assert(z.v>0);}
        }
      }
    }
  }

});
