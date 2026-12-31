import assert from "node:assert/strict";
import test from "node:test";
import {fmBeamsDeck as deck} from "../src/lib/public-fm-beams-hinges-and-reactions-deck";
import {beamTrial,fmBeamsLabs,type FMBeamsModel} from "../src/lib/public-fm-beams-hinges-and-reactions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.2 · Beams, hinges and support reactions",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_beams",21,[
    "An upward normal force or zero",270,"45,30",15,50,45,6,"55 N","26/5","3,7",
    "The vertical component only",40,"32,6","25,4/3",7,12,6,"45/2",15,2,
    50,"16,48",7,"The left contact","3/2,21/2",90,-4,21,35,8
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"45","30")&&ok(14,"25","8/6")&&ok(18,"22.5")&&ok(25,"1.5","10.5"));
  assert(!ok(3,"30","45")&&!ok(9,"6.5")&&!ok(13,"-32","6")&&!ok(14,"25","3/4"));
  assert(!ok(22,"48","16")&&!ok(25,"10.5","1.5")&&!ok(27,"4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.2 · compare reactions with independent moments and cable directions",()=>{
  for(const key of Object.keys(fmBeamsLabs) as FMBeamsModel[]){
    const lab=fmBeamsLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=beamTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const sumX=d.terms.reduce((s,t)=>s+t.fx,0);
      const sumY=d.terms.reduce((s,t)=>s+t.fy,0);
      close(sumX,d.fx);close(sumY,d.fy);
      for(const t of d.terms){
        close((t.foot[0]-d.pivot)*t.fx+t.foot[1]*t.fy,0);
        close(Math.hypot(t.foot[0]-d.pivot,t.foot[1])*t.magnitude,Math.abs(t.moment));
        close(t.moment,(t.x-d.pivot)*t.fy-t.y*t.fx);
      }
      for(const pivot of [0,3,8]){
        const sum=d.terms.reduce((s,t)=>s+(t.x-pivot)*t.fy-t.y*t.fx,0);
        close(sum,d.M+(d.pivot-pivot)*sumY);
      }
      assert(d.ok);
      if(d.kind==="supports"){
        close(d.A+d.B,d.W+d.P);
        close(d.A*(d.b-d.a),d.W*(d.b-4)+d.P*(d.b-d.s));
        const centre=(4*d.W+d.s*d.P)/(d.W+d.P);
        assert.equal(d.possible,d.a<=centre&&centre<=d.b);
        if(key==="fmBeamsReading")close(d.B,d.W/2+step*d.P/16);
      }else{
        assert(d.T>0&&d.hx>0&&d.hy>0&&d.angle<90);
        close(d.H*Math.cos(d.angle*Math.PI/180),d.hx);
        close(d.H*Math.sin(d.angle*Math.PI/180),d.hy);
        close(d.hx*d.y-d.hy*d.x+d.W*d.x/2+d.P*d.x*(1-d.s/d.L),0);
        close(Math.hypot(d.x,d.y),d.L);
        close(Math.hypot(d.tx,d.ty),1);
      }
    }
  }

});
