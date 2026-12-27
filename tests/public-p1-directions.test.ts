import assert from "node:assert/strict";
import test from "node:test";
import {p1DirectionsDeck as deck} from "../src/lib/public-p1-directions-deck";
import {directionTrial,p1DirectionsLabs,type P1DirectionsModel} from "../src/lib/public-p1-directions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 3.3 · compare, turn, construct and bisect without dividing by zero",()=>{
  checkAdvancedHour(deck,"p1","orig_coordinate_geometry_parallel_perpendicular",21,[
    "Parallel and distinct","Coincident",1,[0,1],3,[-2,3],"2/3","~(-1,4)~|~(1,-4)~",
    "The squared gap between the tips is twice the common squared length.","~1/2~|~(-3)/(-6)~","-13/3","1/2,4",
    "~3x+2y=-1~|~y+2=-\\frac32(x-1)~",8,0,[-1,-1],"~y=4~",5,
    "They meet at a right angle.|Only the horizontal line has gradient zero.|Their intersection is ~(-3,0)~.",
    9,0,[-1,-1],"3/2,1/2","3/2",1,"~y=-1/2~|~(y-3)^2=(y+4)^2~",5,"2/3,-3","~y=-1~",-1
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"4/6")&&ok(11,"-26/6")&&ok(12,"0.5","4")&&ok(21,"0")&&ok(23,"1.5","0.5"));
  assert(!ok(6,"3","-2")&&!ok(7,"-2/3")&&!ok(12,"4","1/2")&&!ok(21,"3")&&!ok(28,"-3","2/3"));
});

test("All turns, perpendicular constructions and bisectors satisfy the geometric constraints",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  for(const model of Object.keys(p1DirectionsLabs) as P1DirectionsModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1DirectionsLabs[model].fields;
    for(let t=l;t<=r;t++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++)for(const k of model==="p1DirectionThrough"?[0,1]:[0]){
      const d=directionTrial(model,model==="p1DirectionThrough"?[t,i,j,k,2]:[t,i,j,2]);
      for(const form of d.forms)katex.renderToString(form,{throwOnError:true,strict:"error"});
      if(d.bisect&&d.points[0][0]===t&&d.points[0][1]===j){
        assert.equal(d.kind,"Coincident endpoints");assert.equal(d.lines.length,0);continue;
      }
      const [[p,q,h],[u,v,w]]=d.lines;
      assert.equal(d.square,p*u+q*v===0);
      if(d.crossing){
        const [x,y]=d.crossing;
        near(p*x+q*y+h,0);near(u*x+v*y+w,0);
        assert.equal(d.kind,d.square?"Perpendicular":"Oblique intersection");
      }else{
        near(p*v,q*u);assert.equal(d.kind,p*w===u*h&&q*w===v*h?"Coincident":"Parallel and distinct");
      }
      if(d.turn){
        const [[x,y],[s,r]]=d.points;
        near(x**2+y**2,s**2+r**2);near((x-s)**2+(y-r)**2,2*(x**2+y**2));
        assert.equal(x*r-y*s>0,!j);assert(d.square);
      }
      if(d.build){near(u*t+v*j+w,0);assert.equal(d.square,!!k);assert.equal(!!d.crossing,!!k)}
      if(d.axis){assert.equal(d.square,(i%2===1)!==!!j);assert.equal(d.crossing!==null,d.square)}
      if(d.bisect){
        const [[x,y],[s,r],[mx,my]]=d.points;
        assert(d.square&&d.crossing);
        near(d.crossing[0],(x+s)/2);near(d.crossing[1],(y+r)/2);
        for(const z of [-2,0,3]){
          const X=mx+z*v,Y=my-z*u;
          near(u*X+v*Y+w,0);near(Math.hypot(X-x,Y-y),Math.hypot(X-s,Y-r));
        }
      }
    }
  }
});
