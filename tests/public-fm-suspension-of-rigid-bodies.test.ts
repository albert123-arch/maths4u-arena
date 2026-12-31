import assert from "node:assert/strict";
import test from "node:test";
import {fmSuspensionDeck as deck} from "../src/lib/public-fm-suspension-of-rigid-bodies-deck";
import {hangTrial,fmSuspensionLabs,type FMSuspensionModel} from "../src/lib/public-fm-suspension-of-rigid-bodies-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.6 · Suspension of rigid bodies",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_suspension",21,[
    "Directly below P",-14,"No preferred orientation",27,"0,32","4,-5",13,"5/3","2/3",4,
    "7/3,2","1/3","10/3,5/2","2/3",5,"The plane containing the axis and the pin","2/5","5/2","4/7",16,
    4,5,"3,9",5,3,"Intersect the two traced lines","3,5",12,15,"3/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"10/6")&&ok(13,"20/6","2.5")&&ok(18,"2.5")&&ok(23,"3","9"));
  assert(!ok(2,"14")&&!ok(8,"3/5")&&!ok(17,"5/2")&&!ok(18,"2/5"));
  assert(!ok(23,"9","3")&&!ok(24,"-1")&&!ok(30,"2/3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.6 · suspend rigid forms and check axis versus plane angles",()=>{
  for(const key of Object.keys(fmSuspensionLabs) as FMSuspensionModel[]){
    const lab=fmSuspensionLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=hangTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(Math.hypot(d.gx,d.gy),d.length);
      close(d.moment,-d.weight*d.gx);
      if(key==="fmSuspensionTurn"){
        close(d.gy,-d.length*Math.cos((step-8)*Math.PI/8));
        if(i)assert.equal(d.status,"Neutral");
        else if(step===0||step===16)assert.equal(d.status,"Unstable");
        else if(step===8)assert.equal(d.status,"Stable");
      }else{
        close(d.gx,0);close(d.gy,-d.length);close(d.moment,0);
        assert.equal(d.status,"Stable");
      }
      for(const original of [true,false])for(const yaw of (key==="fmSuspensionCylinder"?[-45,0,30,45]:[0])){
        const v=d.view(original,yaw);
        if(yaw===0)close(Math.hypot(v.P[0]-v.C[0],v.P[1]-v.C[1]),d.length*v.scale);
        if(!original&&key!=="fmSuspensionTurn"){
          close(v.P[0],v.C[0]);assert(v.P[1]<v.C[1]);
        }
        if(key==="fmSuspensionCylinder"){
          assert.equal(v.solid.length,2);close(d.plane+d.acute,90);
          close(Math.tan(d.plane*Math.PI/180),Math.abs(d.dy/d.dx));
        }
        for(const [x,y] of [v.P,v.C,...v.solid.flat(),...v.shape]){
          assert(x>=64&&x<=376&&y>69&&y<223);
        }
      }
    }
  }

});
