import assert from "node:assert/strict";
import test from "node:test";
import {fmTrackContactDeck as deck} from "../src/lib/public-fm-loss-of-contact-and-joined-circular-tracks-deck";
import {trackTrial,fmTrackContactLabs,type FMTrackContactModel} from "../src/lib/public-fm-loss-of-contact-and-joined-circular-tracks-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.8 · Loss of contact and joined circular tracks",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_contact",21,[
    "Up away from the centre",5,40,-4,2,20,"3/4","1/2","75/2",8,
    "Arrival at the rim","3/2","9/10","7/10","45/2",1,3,25,"13,3",80,
    60,"60,100",0,"No launch speed works",84,"2/3",76,"11/15",12,3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"0.75")&&ok(12,"1.5")&&ok(15,"22.5")&&ok(26,"4/6"));
  assert(!ok(4,"4")&&!ok(9,"25")&&!ok(12,"0")&&!ok(19,"3","13"));
  assert(!ok(22,"100","60")&&!ok(25,"64")&&!ok(30,"2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.8 · check rim order, continuity and the one-sided normals at a curvature change",()=>{
  for(const key of Object.keys(fmTrackContactLabs) as FMTrackContactModel[]){
    const lab=fmTrackContactLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=trackTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      if(d.arc){
        close(d.N+d.m*d.v2/d.r,10*d.m*d.c);
        close(d.v2+20*d.r*d.c,d.u2+20*d.r);
        if(d.kind!=="crest"){
          assert(d.N>=-1e-8);
          if(step===16){
            close(d.c,Math.max(d.release,d.cut));
            if(d.cut<=d.release)close(d.N,0);
            else assert(d.N>0);
          }
        }else assert.equal(d.status==="Contact impossible",d.q>1);
      }else{
        close(d.path(8).x,d.R*d.si);close(d.path(8).y,d.R*(1-d.c));
        close(d.path(16).y,d.H);close(d.path(8).v2,d.join2);
        close(d.path(8).N,d.after);close(d.before-d.after,d.join2*(1/d.R+1/d.S));
        close(d.max-d.min,10*d.S*(3*d.c-2));
        assert.equal(d.viable,d.u2>d.min+1e-8&&d.u2<=d.max+1e-8);
        for(let idx=0;idx<=128;idx++){
          const t=idx/8,p=d.path(t);
          close(p.v2+20*p.y,d.u2);
          if(d.viable){
            assert(p.v2>0&&p.N>=-1e-8);
            if(t>=8)assert(p.N>=d.after-1e-8);
          }
        }
      }
    }
  }

});
