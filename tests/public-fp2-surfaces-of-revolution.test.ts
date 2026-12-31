import assert from "node:assert/strict";
import test from "node:test";
import {fp2SurfacesOfRevolutionDeck as deck} from "../src/lib/public-fp2-surfaces-of-revolution-deck";
import {surfaceTrial,onRing,fp2SurfacesOfRevolutionLabs,type FP2SurfacesOfRevolutionModel} from "../src/lib/public-fp2-surfaces-of-revolution-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.9 · Surfaces of revolution",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_surfaces",21,[
    "4,3","~2\\pi\\rho\\Delta s~","13/12",25,"65,90","~2\\pi x\\sqrt{1+4x^2}~","61/54","14/3","38/3","56/3",
    "4,5/4",70,24,9,"The sum counts each patch twice","1,1/2","64/3","10/3",96,"24/5",
    "8,4",40,"6,-4",8,9,"Volume of the solid","~\\pi~","35,64","13/3",56
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"26/24")&&ok(7,"122/108")&&ok(23,"12/2","-8/2"));
  assert(!ok(1,"3","4")&&!ok(5,"65","65")&&!ok(8,"-14/3")&&!ok(17,"32/3")&&!ok(23,"6","4"));
  assert(!ok(26,"Area of the curved wall")&&!ok(28,"64","35")&&!ok(29,"26/3"));
});

test("9231 FP2 4.9 · integrate frusta, check each 3D ring and isolate the camera from the area",()=>{
  const near=(a:number,b:number,tol=1e-8)=>assert(Math.abs(a-b)<tol,[a,b].join(" vs "));
  const labs=fp2SurfacesOfRevolutionLabs;
  for(const key of Object.keys(labs) as FP2SurfacesOfRevolutionModel[])for(const option of [0,1]){
    const p=surfaceTrial(key,[0,1,option,0]);
    const axis=key.endsWith("Ring")||key.endsWith("Bowl")?"y":"x";
    assert.equal(p.axis,axis);
    for(const tex of [p.formula,p.measure])katex.renderToString(tex,{throwOnError:true,strict:"error"});
    let area=0;
    let [h,r]=p.point(0);
    const n=16000;
    for(let k=1;k<=n;k++){
      const [next,radius]=p.point(k/n);
      assert(radius>=0);
      area+=Math.PI*(radius+r)*Math.hypot(next-h,radius-r);
      h=next;r=radius;
    }
    near(area,p.area,3e-6);
    for(let turn=0;turn<=12;turn++)for(let band=1;band<=7;band++){
      const values=[turn,band,option,2],q=surfaceTrial(key,values);
      assert.equal(labs[key].result(values),p.report);
      near(q.area,area,3e-6);
      const [pos,radius]=q.point(band/8);
      near(q.rate,2*Math.PI*radius);
      const [x,y,z]=onRing(axis,[q.h,q.r],turn*Math.PI/6);
      near(axis==="x"?x:y,pos);
      near(Math.hypot(axis==="x"?y:x,z),radius);
      const u=band/8;
      if(key.endsWith("Cone")){near(pos,option?2+2*u:4*u);near(radius,3*pos/4)}
      if(key.endsWith("Bowl")){near(radius**2,2*pos);near(radius**2,u*u*(option?8:3))}
      if(key.endsWith("Zone")){near(pos**2+radius**2,16);near(pos,option?4*u-2:2*u)}
      if(key.endsWith("Arch")){
        const a=Math.PI*u*(option+1);near(pos,a-Math.sin(a));near(radius,2*Math.sin(a/2)**2);
      }
      if(key.endsWith("Ring")){near(pos**2+(radius-3)**2,1);if(!option)assert(radius>=3)}
    }
  }
});
