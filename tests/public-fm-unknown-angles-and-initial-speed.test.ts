import assert from "node:assert/strict";
import test from "node:test";
import {fmLaunchInverseDeck as deck} from "../src/lib/public-fm-unknown-angles-and-initial-speed-deck";
import {inverseTrial,fmLaunchInverseLabs,type FMLaunchInverseModel} from "../src/lib/public-fm-unknown-angles-and-initial-speed-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.4 · Unknown angles and initial speed",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_inverse",21,[
    "~1/\\cos^2\\theta=1+k^2~","36/5","1/3,3",2,45,15,3,2,"The larger slope takes longer",-20,
    "-65/4","-1/2,9/2",-45,26,"1/2","800/3",20,5,"No, the initial ray needs to pass above it","10,15",
    "24,10","5/16","25/2,-15/2","1649/4","10,10","24,10","Time from release to that point","1,3",-1,26
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"7.2")&&ok(12,"-0.5","4.5")&&ok(23,"12.5","-7.5")&&ok(24,"412.25"));
  assert(!ok(3,"3","1/3")&&!ok(10,"20")&&!ok(13,"135")&&!ok(16,"266.67")&&!ok(28,"3","1")&&!ok(29,"5"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.4 · verify candidate angles against both coordinates at a positive time",()=>{
  for(const key of Object.keys(fmLaunchInverseLabs) as FMLaunchInverseModel[]){
    const lab=fmLaunchInverseLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=inverseTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.path.duration>0&&d.options.length===(d.dual?2:1));
      for(const z of d.options){
        assert(z.ux>0&&Math.abs(z.angle)<90);
        close(Math.tan(z.angle*Math.PI/180),z.k);
        close(z.at(16).x,d.D);close(z.at(16).y,d.H);
        close(d.D*z.k-d.H,5*z.duration**2);
        if(d.dual){
          close(z.speed,20);close(d.C*(1+z.k**2)-d.D*z.k+d.H,0);
        }
        for(let n=0;n<=128;n++){
          const p=z.at(n/8);
          close(p.vy**2+z.ux**2+20*p.y,z.speed**2);
          assert(p.y>=p.x*d.H/d.D-1e-8&&p.y<=z.high+1e-8);
        }
      }
      if(d.dual){
        assert(d.options[0].duration<d.options[1].duration);
        assert.equal(d.options[0].k<0,d.kind==="lower");
      }
      if(d.kind==="timed")close(d.path.duration,1+j);
      if(d.kind==="fixed")close(d.path.k,1+j/2);
    }
  }

});
