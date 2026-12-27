import assert from "node:assert/strict";
import test from "node:test";
import {p1SectorAreaDeck as deck} from "../src/lib/public-p1-sector-area-deck";
import {areaTrial,circularPoint,circularArc,p1SectorAreaLabs,type P1SectorAreaModel} from "../src/lib/public-p1-sector-area-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 4.3 · area formulas, fixed arcs and fixed perimeter constraints",()=>{
  checkAdvancedHour(deck,"p1","orig_circular_measure_sector_area",21,[
    9,"75/2","5/12","~24\\pi~ cm²",105,40,[27,108],3,
    "The arc length triples.|The area is nine times as large.|The larger sector has area 225 cm².","3/4",63,17,
    "8,15/8",18,"The total rises towards 36 cm² from below.",6,[6,18],"3/2","~2\\sqrt6~ cm",42,[24,96],
    [8,12],"3,4/3",81,17,0,6,42,34,"11,14/11"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(2,"37.5")&&ok(13,"8","1.875")&&ok(22,"12","8")&&ok(30,"11","28/22"));
  assert(!ok(6,"80")&&!ok(13,"15/8","8")&&!ok(22,"8","8")&&!ok(25,"3")&&!ok(27,"10"));
});

test("Sector fractions, inscribed triangles, positive roots and the admissible area graph",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  const tau=2*Math.PI;
  assert.equal(circularArc(7,0,tau).split("A").length,3);
  for(const model of Object.keys(p1SectorAreaLabs) as P1SectorAreaModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1SectorAreaLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=areaTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      if(d.budget){
        assert.equal(d.valid,k>i/(1+Math.PI)&&k<i);
        near(d.area,i*i/4-(k-i/2)**2);near(d.arc+2*k,2*i);
        assert.equal(d.paired,d.mate!==k&&d.mate>i/(1+Math.PI)&&d.mate<i);
        if(d.paired){near(d.mate*d.partner+2*d.mate,2*i);near(d.partner*d.mate**2/2,d.area)}
      }else assert(d.valid);
      near(d.area,d.theta/tau*Math.PI*d.radius**2);
      if(d.fraction)near(d.area,Math.PI*i*i*k/24);
      if(d.scale)near(j*j*d.area,(i*j)**2*k/8);
      if(d.recover)near(d.goal**2*d.theta/2,d.target);
      if(d.product){
        let sum=0;
        for(let z=0;z<d.pieces;z++){
          const [x,y]=circularPoint(i,d.theta*z/d.pieces),[u,v]=circularPoint(i,d.theta*(z+1)/d.pieces);
          sum+=Math.abs(x*v-y*u)/2;
        }
        near(d.approximate,sum);assert(sum<d.area);
        if(j<e)assert(d.approximate<areaTrial(model,[k,i,j+1,2]).approximate);
      }
    }
  }
});
