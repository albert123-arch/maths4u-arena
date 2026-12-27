import assert from "node:assert/strict";
import test from "node:test";
import {p1TrigGraphsDeck as deck} from "../src/lib/public-p1-trig-graphs-deck";
import {graphTrial,p1TrigGraphsLabs,type P1TrigGraphsModel} from "../src/lib/public-p1-trig-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 5.2 · sketch anchors, translations, asymptotes and periodic measurements",()=>{
  checkAdvancedHour(deck,"p1","orig_trigonometry_graphs",21,[
    [90,270],"1/2,3/2",-1,"~y=\\cos x~",[-1,7],[2,4],-3,
    "Every output is 2.|The amplitude is 0.|There is no least positive period.",
    90,4,3,[180,90],-20,"45° left","1/6",[60,150],[-45,45],1,6,
    "The branches are separate and there is no point at 90°.",[3,45],[7,3],3,"1/3",[6,12],7,
    "~h=7-2\\cos(\\pi t/6)~",[-3,3],30,"-1/6,1/6"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(2,"1.5","0.5")&&ok(17,"45","-45")&&ok(24,"2/6")&&ok(30,"-2/12","1/6"));
  assert(!ok(1,"270","90")&&!ok(6,"4","2")&&!ok(9,"1440")&&!ok(13,"20")&&!ok(15,"1/2"));
  assert(!ok(17,"-45","-45")&&!ok(21,"6","45")&&!ok(25,"12","6")&&!ok(30,"1/6","-1/6"));
});

test("Check every plotted coordinate and keep each tangent branch strictly between its poles",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-7);
  for(const model of Object.keys(p1TrigGraphsLabs) as P1TrigGraphsModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1TrigGraphsLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=graphTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      const radians=(x:number)=>(x*d.b+d.c)*Math.PI/180;
      const at=(x:number)=>d.a*[Math.sin,Math.cos,Math.tan][d.fn](radians(x))+d.d;
      assert(d.lines.length);
      near(d.T*d.b,d.fn===2?180:360);
      for(const part of d.lines){
        assert(!d.poles.some(p=>part[0][0]<=p&&part.at(-1)![0]>=p));
        for(const [x,y] of part){
          assert(x>=d.lo-1e-8&&x<=d.hi+1e-8&&Math.abs(y)<=d.limit+1e-8);
          near(y,at(x));near(y,at(x+d.T));
        }
      }
      for(const pole of d.poles)near(Math.cos(radians(pole)),0);
      if(d.value===null){assert(d.gap);near(Math.cos(radians(d.probe)),0)}
      else near(d.value,at(d.probe));
      if(d.phase)near(radians(d.shift),0);
      if(d.height)assert(d.min===i-Math.abs(k)&&d.max===i+Math.abs(k));
      if(d.daily){near(at(0),7-i);near(at(180/j),7+i);near(d.value!,7-i*Math.cos(j*Math.PI*k/12))}
    }
  }
});
