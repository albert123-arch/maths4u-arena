import assert from "node:assert/strict";
import test from "node:test";
import {fmWireCentresDeck as deck} from "../src/lib/public-fm-centres-of-mass-of-rods-and-wires-deck";
import {wireTrial,fmWireCentresLabs,type FMWireCentresModel} from "../src/lib/public-fm-centres-of-mass-of-rods-and-wires-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.3 · Centres of mass of rods and wires",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_wires",21,[
    "The length of the section",-3,"10,-20","7/22",9,"2,2","9/5,-4/5","3/2,1/2","On the open segment joining the midpoints","3,2/3",
    30,156,"5,3/2","0,5/4","28/17,39/34","~\\pi/3~",4,10,"12,12",8,
    4,2,-3,"No, the required point is off the rod","9/2","1/2,5/2","It stays fixed",1,"2,2",14
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"14/44")&&ok(7,"1.8","-0.8")&&ok(14,"0","1.25")&&ok(26,"0.5","5/2"));
  assert(!ok(2,"3")&&!ok(3,"10","20")&&!ok(5,"3")&&!ok(7,"-4/5","9/5"));
  assert(!ok(16,"~2\\pi/3~")&&!ok(19,"6","6")&&!ok(23,"3")&&!ok(25,"3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.3 · weight wires by length and test the arc and chord",()=>{
  for(const key of Object.keys(fmWireCentresLabs) as FMWireCentresModel[]){
    const lab=fmWireCentresLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=wireTrial(key,settings);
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
        if(p.path.length===2){
          close(p.x,(p.path[0][0]+p.path[1][0])/2);
          close(p.y,(p.path[0][1]+p.path[1][1])/2);
        }
      }
      if(key==="fmWireCentresArc"){
        const r=i?2:3,angle=(60+7.5*step)*Math.PI/180;
        const l=r*angle,c=j?2*r*Math.sin(angle/2):0;
        close(d.mass,l+c);
        close(d.x,0);
        close(d.mass*d.y,2*r*r*Math.sin(angle/2)+c*r*Math.cos(angle/2));
        for(const [x,y] of d.parts[0].path)close(Math.hypot(x,y),r);
      }
      if(key==="fmWireCentresLine"&&i===j)close(d.x,(4-(2+step/4))/2);
      if(key==="fmWireCentresClip")close(d.x,(4*(j?4:2)+(i?2:4)*(step/2-4))/d.mass);
    }
  }

});
