import assert from "node:assert/strict";
import test from "node:test";
import {fmConstraintsDeck as deck} from "../src/lib/public-fm-multiple-strings-and-elastic-constraints-deck";
import {constraintTrial,fmConstraintsLabs,type FMConstraintsModel} from "../src/lib/public-fm-multiple-strings-and-elastic-constraints-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.5 · Multiple strings and elastic constraints",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_connected",21,[
    "Inwards and down","15,20","75/2",24,16,"The assumed configuration is impossible",4,2,"25/3","84/13,20/13",
    "25/2","8,6","17/4","11/2","2,6",0,10,"10/3",16,10,
    "Vertical equilibrium only",2,12,"60/7",3,"13/4",2,2,"10/3","100/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"37.5")&&ok(11,"12.5")&&ok(13,"4.25")&&ok(26,"3.25"));
  assert(!ok(2,"20","15")&&!ok(10,"20/13","84/13")&&!ok(12,"6","8"));
  assert(!ok(18,"10")&&!ok(23,"16")&&!ok(26,"3")&&!ok(30,"50/3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.5 · check for lost tension and recover the actual elastic orbit radius",()=>{
  for(const key of Object.keys(fmConstraintsLabs) as FMConstraintsModel[]){
    const lab=fmConstraintsLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=constraintTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const {r,h,k,m,L,D,upper,lower,u}=d;
      close(L*L,h*h+r*r);
      if(d.pair){
        close(D*D,k*k+r*r);close(upper*h/L-lower*k/D,10*m);
        close(upper*r/L+lower*r/D,m*r*u);
        assert.equal(d.status==="Impossible pair",10>h*u+1e-8);
        if(key==="fmConstraintsRead")close(lower,2*step);
      }else{
        close(upper,(i?40:20)*(L-2)/2);
        assert.equal(d.status==="Steady orbit",upper>(d.pendulum?10*m:0));
        if(u>0){
          close(m*L*u,upper);
          if(d.pendulum){close(upper*h/L,10*m);assert(r>0)}
          else close(r,L);
        }else if(d.pendulum)close(r,0);
      }
    }
  }

});
