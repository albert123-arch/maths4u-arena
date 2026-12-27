import assert from "node:assert/strict";
import test from "node:test";
import {p1RadiansDeck as deck} from "../src/lib/public-p1-radians-deck";
import {radianTrial,exactPi,p1RadiansLabs,type P1RadiansModel} from "../src/lib/public-p1-radians-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 4.1 · arc ratio, exact angles, calculator settings and repeated turns",()=>{
  checkAdvancedHour(deck,"p1","orig_circular_measure_radians",21,[
    1,"3/2","8/5","21,7/3","The central angle is 1 radian.|The chord is shorter than 5 cm.",
    "1/4",252,"~-5\\pi/3~","11/2",15,"11/18","~-3\\pi/4~","7/4",75,
    "~2\\pi/5~ radians|~4\\pi/10~ radians|One fifth of a complete turn",330,57,143.2,0.209,"Obtuse",
    "It is between 170° and 180°.","1/6",45,"-1/3","~\\pi~",[2,45],
    "~5\\pi/3~|~-7\\pi/3~|~11\\pi/3~","9/4","13/6","1/6"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(2,"1.5")&&ok(4,"21","14/6")&&ok(11,"110/180")&&ok(24,"-2/6")&&ok(28,"2.25"));
  assert(!ok(2,"2/3")&&!ok(11,"110")&&!ok(18,"143.3")&&!ok(19,"0.210")&&!ok(26,"45","2")&&!ok(29,"1/6"));
});

test("All dial states preserve angle, direction, period, scale and endpoint conventions",()=>{
  assert.equal(exactPi(-4,4).text,"-π");
  assert.equal(exactPi(0,3).text,"0");
  assert.equal(exactPi(330,180).text,"11π/6");
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const model of Object.keys(p1RadiansLabs) as P1RadiansModel[]){
    const [[,l,r],[,s,t],[,u,v]]=p1RadiansLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=s;i<=t;i++)for(let j=u;j<=v;j++){
      const d=radianTrial(model,[k,i,j,2]);
      for(const form of [d.tex,d.pi.tex,d.principal.tex])katex.renderToString(form,{throwOnError:true,strict:"error"});
      near(d.degrees*Math.PI,d.theta*180);
      near(d.remainder+Math.sign(d.theta)*2*Math.PI*d.laps,d.theta);
      assert(Math.abs(d.remainder)<2*Math.PI&&d.laps<=5);
      if(d.bend)near(d.theta*i*j,k*j);
      if(d.slices)near(d.degrees,(j?-360:360)*k/i);
      if(d.dial){
        near(d.degrees,k*[5,10,15,18][i-1]);
        near(d.theta,radianTrial(model,[k,i,1-j,2]).theta);
      }
      if(d.compare){
        near(d.other,radianTrial(model,[k,i,1-j,2]).theta);
        near(d.value,k/[1,2,4,10][i-1]);
      }
      if(d.same){
        const y=d.representative*Math.PI/i;
        near(Math.cos(d.theta),Math.cos(y));near(Math.sin(d.theta),Math.sin(y));
        assert(j?d.representative>-i&&d.representative<=i:d.representative>=0&&d.representative<2*i);
        assert(Number.isInteger((k-d.representative)/(2*i)));
      }
    }
  }
});
