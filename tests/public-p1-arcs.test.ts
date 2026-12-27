import assert from "node:assert/strict";
import test from "node:test";
import {p1ArcsDeck as deck} from "../src/lib/public-p1-arcs-deck";
import {arcTrial,p1ArcsLabs,type P1ArcsModel} from "../src/lib/public-p1-arcs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 4.2 · arc lengths, inverse ratios, sector boundaries and rolling turns",()=>{
  checkAdvancedHour(deck,"p1","orig_circular_measure_arc_length",21,[
    "27/2","27/4",5,"The longer arc is 24 cm.|The longer arc is twice the shorter one.|The arcs use the same fraction of a full turn.",
    7,"~10\\pi~ cm","21/4","3/8","14/3","5/4",12,"4,8/5",7,8,35,18,12,"7/4",1,
    19,"~18+12\\pi~ cm",8,60,20,18,"15/2",14,10,[12,3],"4/3"
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6.75")&&ok(7,"5.25")&&ok(12,"4","1.6")&&ok(26,"7.5")&&ok(30,"24/18"));
  assert(!ok(2,"13.5")&&!ok(12,"1.6","4")&&!ok(15,"15")&&!ok(20,"5")&&!ok(29,"3","12")&&!ok(30,"1/3"));
});

test("All arc models conserve lengths, endpoint directions and complete revolutions",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  const tau=2*Math.PI;
  for(const model of Object.keys(p1ArcsLabs) as P1ArcsModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1ArcsLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=arcTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      near(d.length,tau*d.radius*(d.theta/tau));
      if(!d.wheel)assert(d.theta>0&&d.theta<tau&&d.second<tau);
      if(d.unwrap){
        const left=i*k*(4-j)/16;
        near(left+d.part*d.length,d.length);
        near(d.length,arcTrial(model,[k,i,0,2]).length);
      }
      if(d.convert)near(d.length,(15*k/360)*tau*i);
      if(d.same){near(d.length,j);near(d.second*i,j);near(d.theta/d.second,i/k)}
      if(d.walk)near(d.perimeter-d.walked,(2-j)*i);
      if(d.other){
        const pair=arcTrial(model,[k,i,1-j,2]);
        near(d.length+pair.length,tau*i);near(d.perimeter+pair.perimeter,(tau+4)*i);
        assert.equal(d.theta>Math.PI,!!j);
        near(Math.sin(d.theta),-Math.sin(pair.theta));near(Math.cos(d.theta),Math.cos(pair.theta));
      }
      if(d.wheel){
        near(d.length/i,k*[Math.PI/6,.5,.25][j]);
        assert.equal(d.full,Math.floor(d.theta/tau));
        if(!j)assert.equal(d.full,Math.floor(k/12));
      }
    }
  }
});
