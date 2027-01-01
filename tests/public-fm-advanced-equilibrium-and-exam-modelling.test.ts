import assert from "node:assert/strict";
import test from "node:test";
import {fmEquilibriumReviewDeck as deck} from "../src/lib/public-fm-advanced-equilibrium-and-exam-modelling-deck";
import {designTrial,fmEquilibriumReviewLabs,type FMEquilibriumReviewModel} from "../src/lib/public-fm-advanced-equilibrium-and-exam-modelling-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.9 · Advanced equilibrium and exam modelling",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_modelling",21,[
    "7,5","41/11,31/11","19/35",3,"Anticlockwise",2,"7/2",4,"1/2","5 m",
    30,"225/2","165/2,110","9/2","80,100",-20,"40,160","2/3,22/3",0,160,
    "18/5,13/5",6,"170/3","Insufficient friction","17/30","707/110","130/3",3,140,"4/3,20/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"82/22","62/22")&&ok(7,"3.5")&&ok(13,"82.5","110")&&ok(21,"3.6","2.6"));
  assert(!ok(1,"5","7")&&!ok(3,"35/19")&&!ok(16,"20")&&!ok(18,"0","8"));
  assert(!ok(27,"170/3")&&!ok(29,"200")&&!ok(30,"20/3","4/3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.9 · test signed areas, inverse densities, pins and unilateral supports",()=>{
  for(const key of Object.keys(fmEquilibriumReviewLabs) as FMEquilibriumReviewModel[]){
    const lab=fmEquilibriumReviewLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=designTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const {w,q,area,cx,cy,pin,turn,density,L,middle,vertical,horizontal,weight,loadAt,A,B,load,p,left,right}=d;
      const foot=8*(6-q),top=(8-w)*q;
      close(foot+top,area);close(foot*4+top*(8-w)/2,cx*area);
      close(foot*(6-q)/2+top*(6-q/2),cy*area);
      close((cx-pin)*Math.cos(turn)-(6-cy)*Math.sin(turn),0);
      assert((cx-pin)*Math.sin(turn)+(6-cy)*Math.cos(turn)>0);
      close(16*L*(middle-2),4*w*density*(4+w/2-middle));
      close(d.pinY+vertical,weight+120);close(horizontal*d.rise,vertical*6);
      close(3*weight+120*(6-loadAt),6*d.pinY);
      close(d.tension**2,horizontal**2+vertical**2);
      close(A+B,80+load);close(left*A+right*B,320+p*load);
      assert.equal(p>=d.lo&&p<=d.hi,Math.min(A,B)>=0);
      close((7-cx)*100,d.tipForce*6);close((d.contact-cx)*100,6*d.P);
      if(d.form==="ledge")assert.equal(d.report.includes("Cannot"),d.P>d.slide||d.contact>7);
    }
  }

});
