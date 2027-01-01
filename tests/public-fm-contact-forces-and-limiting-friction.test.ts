import assert from "node:assert/strict";
import test from "node:test";
import {fmContactsDeck as deck} from "../src/lib/public-fm-contact-forces-and-limiting-friction-deck";
import {frictionTrial,fmContactsLabs,type FMContactsModel} from "../src/lib/public-fm-contact-forces-and-limiting-friction-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.7 · Contact forces and limiting friction",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_contacts",21,[
    "7 N west",8,21,"3/10",30,"72,-21","3/16","The floor would have to pull down",30,60,
    "Uphill",30,-15,"30,60","1/2",15,"120,45","9/16","3/5",4,
    4,"63/2","90,30","Only the wall","25/4","25/4,150/19",0,"3/7","7,43","1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"0.3")&&ok(6,"72","-21")&&ok(22,"31.5")&&ok(26,"6.25","300/38"));
  assert(!ok(2,"-8")&&!ok(4,"10/3")&&!ok(6,"72","21")&&!ok(13,"15"));
  assert(!ok(19,"0.61")&&!ok(26,"150/19","25/4")&&!ok(30,"3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.7 · resolve signs, test both friction bounds and enforce non-negative normals",()=>{
  for(const key of Object.keys(fmContactsLabs) as FMContactsModel[]){
    const lab=fmContactsLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=frictionTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.cap,d.N*d.mu);
      const possible=d.N>=0&&Math.abs(d.F)<=d.cap+1e-8&&Math.abs(d.Y)<=d.upper+1e-8;
      assert.equal(possible,["Within limits","Limiting"].includes(d.status));
      if(key==="fmContactsLevel"){
        close(d.F+3*step,i?30:20);close(d.N,60);
      }else if(key==="fmContactsTilt"){
        close(d.F+3*step,0);close(d.N+(i?-4:4)*step,60);
        if(step===16&&!i)assert.equal(d.status,"Contact lost");
        if(i&&!j&&step===12)assert.equal(d.status,"Limiting");
      }else if(key==="fmContactsSlope"){
        close((d.F+5*step)**2+d.N**2,(i?75:50)**2);
        close(4*(d.F+5*step),3*d.N);
      }else{
        close(d.H,d.F);
        if(key==="fmContactsLadder"){
          close(d.N,i?120:80);close(4*d.H,1.5*(d.N-40)+120*step/16);
        }else{
          close(d.N+d.Y,100);close(4*d.H+3*d.Y,150);
          close(d.upper,d.H*(j?.5:.25));
          if(!i&&!j)assert.equal(possible,2*step>=25/4&&2*step<=150/19);
        }
      }
    }
  }

});
