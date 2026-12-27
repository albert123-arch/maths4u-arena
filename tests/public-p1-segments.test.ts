import assert from "node:assert/strict";
import test from "node:test";
import {p1SegmentsDeck as deck} from "../src/lib/public-p1-segments-deck";
import {segmentTrial,p1SegmentsLabs,type P1SegmentsModel} from "../src/lib/public-p1-segments-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 4.4 · distinguish half angles, triangles, chords and the two segments",()=>{
  checkAdvancedHour(deck,"p1","orig_circular_measure_segments",21,[
    14,[5,300],34,6,"51/2","1.287",15,"9 cm|14 cm","Half the smaller central angle","19.31",
    "121/2",16,[30,150],60,10,18,[48,36],"~50(5\\pi/12-\\sin(5\\pi/12))~","0.215",10,
    [8,16],"~75\\pi+50~","34.55","67.36",13,[12,8],
    "The chord length stays the same.|The second piece contains the centre.|The two areas add to one disc area.",
    24,"0.755",[20,12]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(5,"25.5")&&ok(13,"150","30")&&ok(19,"0.215")&&ok(21,"8","16"));
  assert(!ok(1,"7")&&!ok(6,"0.644")&&!ok(10,"19.310")&&!ok(13,"30","30")&&!ok(17,"36","48"));
  assert(!ok(23,"18.55")&&!ok(25,"26")&&!ok(30,"4","12"));
});

test("Validate all chord positions by cosine rule, Heron, arc and disc complements",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  const pi=Math.PI;
  for(const model of Object.keys(p1SegmentsLabs) as P1SegmentsModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1SegmentsLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=segmentTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      if(d.test&&k>2*i){
        assert(!d.valid&&d.report.includes("Impossible chord"));continue;
      }
      assert(d.valid&&d.angle>0&&d.angle<2*pi);
      if(d.test)near(d.chord,k);
      near(d.chord**2,2*i*i*(1-Math.cos(d.angle)));
      near(d.distance**2+(d.chord/2)**2,i*i);
      const h=i+d.chord/2;
      near(d.triangle**2,Math.max(0,h*(h-i)**2*(h-d.chord)));
      near(d.area,i*i*(d.angle-Math.sin(d.angle))/2);
      near(d.small+d.large,pi*i*i);
      assert(d.area>0&&d.area<pi*i*i);
      assert(d.arc>d.chord);
      if(d.sweep)near(d.triangle,segmentTrial(model,[12-k,i,j,2]).triangle);
      if(d.cut){
        near(i*Math.cos(d.angle/2),i*k/10);
        const other=segmentTrial(model,[-k,i,j,2]);
        near(d.area+other.area,pi*i*i);
        near(d.perimeter+other.perimeter,2*(pi*i+d.chord));
      }
    }
  }
});
