import assert from "node:assert/strict";
import test from "node:test";
import {fmSolidCentresDeck as deck} from "../src/lib/public-fm-centres-of-mass-of-composite-solids-deck";
import {solidTrial,fmSolidCentresLabs,type FMSolidCentresModel,solidView} from "../src/lib/public-fm-centres-of-mass-of-composite-solids-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.5 · Centres of mass of composite solids",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_solids",21,[
    "The curved surface area only","-9/4",1,2,9,3,"17/2","129/32","31/10",48,
    "5/2,-3/2","3/2","9/10","3/4",75,8,64,"69/16","Down the axis","25/2",
    2,"1/27",9,"36/13","17/7",10,"Below halfway","5/2","4/5","8/125"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-2.25")&&ok(4,"2")&&ok(11,"2.5","-1.5")&&ok(24,"72/26"));
  assert(!ok(2,"9/4")&&!ok(4,"3")&&!ok(5,"3")&&!ok(11,"2.5","1.5"));
  assert(!ok(13,"-9/10")&&!ok(16,"2")&&!ok(22,"1/3")&&!ok(30,"27/125"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.5 · rotate solid profiles and test masses, sections and inversion",()=>{
  for(const key of Object.keys(fmSolidCentresLabs) as FMSolidCentresModel[]){
    const lab=fmSolidCentresLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=solidTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.mass>0&&d.y>=d.low&&d.y<=d.high);
      close(d.parts.reduce((sum,[,m,y])=>sum+m*(y-d.y),0),0);
      if(key==="fmSolidCentresShell")close(d.y,(j?-1:1)*(1+step/4)*(i?0.5:3/8));
      if(key==="fmSolidCentresFrustum"){
        const h=2+step/4,R=i?4:3,r=R*(8-h)/8;
        close(d.mass,h*(R*R+R*r+r*r)/3);
        const fromBase=h*(R*R+2*R*r+3*r*r)/(4*(R*R+R*r+r*r));
        close(d.y,j?h-fromBase:fromBase);
      }
      if(key==="fmSolidCentresVoid"){
        const mirror=solidTrial(key,[step,i,1-j,2]);close(d.y+mirror.y,6);
        assert(j?d.y>3:d.y<3);
      }
      for(const tilt of [-55,0,23,55]){
        const {surfaces,level}=solidView(d,tilt);
        assert(level(d.y)>64&&level(d.y)<262);
        assert(level(d.high)<level(d.low));
        for(const skin of surfaces){
          assert(skin.faces.length>=32);
          for(const line of skin.lines)for(const [x,y,z] of line){
            assert(x>=122&&x<=318&&y>=65&&y<=261&&Number.isFinite(z));
          }
          assert(skin.faces.every((f,n)=>n===0||f.depth>=skin.faces[n-1].depth));
        }
      }
    }
  }

});
