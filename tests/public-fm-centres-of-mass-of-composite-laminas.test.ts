import assert from "node:assert/strict";
import test from "node:test";
import {fmLaminasDeck as deck} from "../src/lib/public-fm-centres-of-mass-of-composite-laminas-deck";
import {laminaTrial,fmLaminasLabs,type FMLaminasModel} from "../src/lib/public-fm-centres-of-mass-of-composite-laminas-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.4 · Centres of mass of composite laminas",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_laminas",21,[
    "Its area","3,5",5,"26/7",7,28,"6,9/2","9/2","13/4,9/4","The position can be valid",
    "Left with no change of height","63/11","-1,2",15,"-3/8","The thin arc centre",12,"12,12",8,18,
    15,3,2,"7/2",10,2,"6 m","4,4","7/2",3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"3","5")&&ok(4,"52/14")&&ok(9,"3.25","2.25")&&ok(15,"-0.375"));
  assert(!ok(2,"5","3")&&!ok(3,"3")&&!ok(6,"32")&&!ok(7,"-6","-4.5"));
  assert(!ok(15,"3/8")&&!ok(23,"1/2")&&!ok(26,"7")&&!ok(30,"1/3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.4 · compare cuts with disjoint pieces and test polygon first moments",()=>{
  for(const key of Object.keys(fmLaminasLabs) as FMLaminasModel[]){
    const lab=fmLaminasLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=laminaTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.mass>0);
      close(d.parts.reduce((s,p)=>s+p.mass*(p.x-d.x),0),0);
      close(d.parts.reduce((s,p)=>s+p.mass*(p.y-d.y),0),0);
      for(const p of d.parts){
        for(const [x,y] of p.path){
          assert(d.X(x)>=57.99&&d.X(x)<=382.01);
          assert(d.Y(y)>=75.99&&d.Y(y)<=242.01);
        }
      }
      assert(d.x>=d.lo-1e-8&&d.x<=d.hi+1e-8&&d.y>=d.low-1e-8&&d.y<=d.high+1e-8);
      for(const p of d.parts){
        assert(p.filled);
        if(p.name==="Sector")continue;
        let twice=0,x6=0,y6=0;
        for(let n=1;n<p.path.length;n++){
          const [u,v]=p.path[n-1],[x,y]=p.path[n],factor=u*y-v*x;
          twice+=factor;x6+=(u+x)*factor;y6+=(v+y)*factor;
        }
        close(p.x,x6/(3*twice));close(p.y,y6/(3*twice));
        if(key!=="fmLaminasDensity")close(Math.abs(p.mass),twice/2);
      }
      if(key==="fmLaminasAngle"){
        const opposite=laminaTrial(key,[step,i,1-j,2]);
        close(d.x,opposite.x);close(d.y,opposite.y);close(d.mass,opposite.mass);
      }
      if(key==="fmLaminasHole"&&j){close(d.x,5);close(d.y,3)}
      if(key==="fmLaminasSector"){
        const r=i?4:3,a=(60+step*7.5)*Math.PI/360;
        close(d.mass,r*r*a+(j?2*r:0));
        close(d.y*d.mass,2*r**3*Math.sin(a)/3-(j?r:0));
      }
      if(key==="fmLaminasDensity"&&i===1-j)close(d.x,4);
    }
  }

});
