import assert from "node:assert/strict";
import test from "node:test";
import {p1CompositesDeck as deck} from "../src/lib/public-p1-composites-deck";
import {compositeTrial,p1CompositesLabs,type P1CompositesModel} from "../src/lib/public-p1-composites-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 4.5 · count exposed joins, sectors, overlap areas and tangent lengths",()=>{
  checkAdvancedHour(deck,"p1","orig_circular_measure_composite_sectors",21,[
    [36,8],25,[24,288],"~36+4\\pi~",12,16,[12,8],"7/4",40,"~15\\pi~|60",
    "2/3",12,[24,18],"134.71",8,[13,15],28,5,"18.16","36.90",
    [18,6],"4/3",2,"~30+6\\pi~|~45+6\\pi~",[153,4],"3/2,9/4","~4\\pi~","3/2,72","32.70",56
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(8,"1.75")&&ok(11,"4/6")&&ok(20,"36.90")&&ok(26,"1.5","2.25")&&ok(28,"1.5","72"));
  assert(!ok(1,"52","8")&&!ok(5,"6")&&!ok(14,"22.36")&&!ok(20,"36.9")&&!ok(29,"32.7")&&!ok(30,"55"));
});

test("Track joins, ring closure, chord decompositions and loops at every model setting",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  const pi=Math.PI;
  for(const model of Object.keys(p1CompositesLabs) as P1CompositesModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1CompositesLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=compositeTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      if(d.track){
        near(d.area,2*i*(k+2*i)-(4-pi)*i*i);
        near(d.perimeter,2*(k+2*i)+2*i*pi-4*i);
      }else if(d.strip){
        near(d.area,j*(i+j/2)*k*pi/12);
        near(d.perimeter,d.area*2/j+(k===24?0:2*j));
      }else if(d.lens||d.pair){
        near(d.union+d.overlap,pi*(d.r**2+d.R**2));
        if(d.lens&&k>=20){
          near(d.overlap,0);near(d.perimeter,j?4*pi*i:0);continue;
        }
        const h=d.height;
        near(d.r**2,h*h+d.left**2);near(d.R**2,h*h+d.right**2);
        const p=Math.acos(d.left/d.r),q=Math.acos(d.right/d.R);
        near(d.overlap,d.r**2*p+d.R**2*q-(d.left+d.right)*h);
        near(d.curved,2*(p*d.r+q*d.R));
        if(d.pair){
          const flip=compositeTrial(model,[k,j,i,2]);
          near(flip.area,d.area);near(d.area,d.overlap);near(flip.perimeter,d.perimeter);
        }else{
          const flip=compositeTrial(model,[k,i,1-j,2]);
          near(flip.area+d.area,2*pi*i*i);near(flip.perimeter+d.perimeter,4*pi*i);
        }
      }else{
        const point=(t:number)=>[d.core*Math.cos(t),d.core*Math.sin(t)];
        const [x,y]=point(-pi/j),[u,v]=point(pi/j);
        near(Math.hypot(x-u,y-v),k+2*i);
        near(d.area,j*(x+i)*(v-y)+pi*i*i-j*x*(v-y)/2);
        near(d.perimeter,j*(v-y+2*pi*i/j));
      }
      assert(d.area>0&&d.perimeter>0);
    }
  }
});
