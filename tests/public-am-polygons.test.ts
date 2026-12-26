import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amPolygonsDeck as deck} from "../src/lib/public-am-polygons-deck";
import {axisTriangle,cornerPlot,diagonalTest,slidingSide} from "../src/lib/public-am-polygons-tools";
import {assess} from "../src/lib/public-number-tools";
import type {Point} from "../src/lib/public-simple-plane-transformations-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9,a+" ≠ "+b);
const typeset=(tex:string)=>katex.renderToString(tex,{strict:"error",throwOnError:true});
const seed=(n:number)=>deck.fullLesson[n-1].seed;
function region(points:Point[]){
  let twice=0,perimeter=0;
  points.forEach(([x,y],i)=>{
    const [u,v]=points[(i+1)%points.length];
    twice+=x*v-y*u;
    perimeter+=Math.hypot(u-x,v-y);
  });
  return {area:Math.abs(twice)/2,perimeter};
}
function rational(str:string){
  const [n,d=1]=str.split("/").map(Number);
  return n/d;
}

test("0606 7.3b · complete hour, exact answers, independent areas and unrounded lengths",()=>{
  checkAdditionalHour(deck,"lines-areas-from-lines",21,[
    [6,9],12,2.5,12,4,[0.5,1],[0,-4],-1,"1/2,5/3","The diagonals have different midpoints.",
    "Rectangle",20,"Rhombus",22,"~6\\sqrt5~",24,15,32,[24,2],[-5,9],28,52,55,24,[144,48],
    "~22+\\sqrt{34}~",9,5,[20,25],[87.5,324]
  ]);
  const qs=deck.fullLesson;
  for(const [n,w] of [[2,"-12"],[4,"-12"],[5,"2"],[14,"74"],[18,"64"],[21,"26"],[27,"4"],[28,"-5"]] as const){
    assert(!assess(qs[n-1],[w]).correct);
  }
  assert(!assess(qs[19],["9"]).correct);
  assert(!assess(qs[29],["90","324"]).correct);
  near(region(axisTriangle([2,1,12]).points).area,36);
  near(region(axisTriangle([3,4,12]).points).area/region(axisTriangle(seed(5)).points).area,4);
  const quad=(n:number)=>diagonalTest(seed(n));
  assert.deepEqual(quad(6).ac,[0.5,1]);
  assert.deepEqual(diagonalTest([...seed(7).slice(0,8),2]).points[3],[0,-4]);
  assert.deepEqual(quad(8).sides.map(v=>v.m),["1/3","-3","1/3","-3"]);
  assert.deepEqual(quad(9).sides.map(v=>v.m),["1/2","5/3","1/2","5/3"]);
  assert.deepEqual([10,11,12,13].map(n=>quad(n).shape),["Not a parallelogram","Rectangle","Square","Rhombus"]);
  near(region(quad(12).points).area,20);
  near(region(quad(14).points).perimeter,22);
  near(region(quad(15).points).perimeter,6*Math.sqrt(5));
  assert.deepEqual(slidingSide(seed(17)).points,[[-4,-3],[-4,3],[1,6]]);
  for(const [n,area] of [[16,24],[17,15],[18,32],[19,24]])near(region(slidingSide(seed(n)).points).area,area);
  near(region(slidingSide(seed(19)).points).perimeter-region(slidingSide([-2,1,6,6,4,0,0]).points).perimeter,2);
  for(const y of [-5,9])near(region([[-4,2],[4,2],[1,y]]).area,28);
  near(region(slidingSide(seed(21)).points).perimeter,28);
  const actual=(n:number)=>region(cornerPlot(seed(n)).points.map(([x,y])=>[x*seed(n)[4],y*seed(n)[4]]));
  near(actual(22).area,52);near(actual(23).area,55);near(actual(24).perimeter,24);
  near(actual(25).area,144);near(actual(25).perimeter,48);
  near(actual(26).perimeter,22+Math.sqrt(34));
  near(region(cornerPlot([4,6,5,9-5,1]).points).area,70);
  near(region(axisTriangle(seed(28)).points).area,5);
  assert.equal(quad(29).shape,"Square");
  assert.deepEqual(region(quad(29).points),{area:25,perimeter:20});
  near(actual(30).perimeter-2.5,87.5);near(actual(30).area,324);
});

test("0606 7.3b · every line setting including missing intercepts, negative cuts and collapse",()=>{
  for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)for(let c=-24;c<=24;c++){
    const t=axisTriangle([a,b,c]);
    assert.equal(t.area===null,a*b*c===0);
    if(!c||c===13)typeset(t.line.tex);
    for(const [x,y] of t.line.points)near(a*x+b*y,c);
    if(t.area){
      near(region(t.points).area,rational(t.area));
      assert.equal(t.area,axisTriangle([-a,b,c]).area);
    }
  }
});

test("0606 7.3b · diagonal test agrees with side vectors, including crossed and flat shapes",()=>{
  assert.equal(diagonalTest([0,0,4,4,0,4,4,0,1]).shape,"Crossed sides");
  assert.equal(diagonalTest([0,0,0,4,4,0,4,4,0]).shape,"Crossed sides");
  assert.equal(diagonalTest([0,0,4,0,3,2,1,2,1]).shape,"Not a parallelogram");
  assert.equal(diagonalTest([0,0,1,1,1,1,1,0,1]).shape,"Repeated or collinear vertices");
  assert.equal(diagonalTest([0,0,0,1,1,1,1,0,1]).sides[0].m,"Vertical");
  for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let u=-6;u<=6;u++)for(let v=-6;v<=6;v++){
    const t=diagonalTest([x,y,0,0,u,v,1,-1,2]);
    const right=x*u+y*v===0,equal=x*x+y*y===u*u+v*v;
    const expected=x*v===u*y?"Repeated or collinear vertices":right?(equal?"Square":"Rectangle"):(equal?"Rhombus":"Parallelogram");
    assert.equal(t.shape,expected);
    assert.deepEqual(t.ac,t.bd);
    assert.deepEqual(t.sides.slice(0,2),t.sides.slice(2));
    near(region(t.points).area,Math.abs(x*v-y*u));
  }
});

test("0606 7.3b · signed heights and exterior feet in both orientations",()=>{
  for(let b=1;b<=12;b++)for(let t=0;t<=12;t++)for(let h=-9;h<=9;h++)for(let shift=-10;shift<=10;shift++)for(const vertical of [0,1]){
    const shape=slidingSide([-6,5,b,t,h,shift,vertical]);
    const {area,perimeter}=region(shape.points);
    near(shape.area,area);
    assert.equal(shape.points.length,t?4:3);
    assert.equal(shape.foot[vertical],shape.points.at(-1)![vertical]);
    assert.equal(shape.foot[1-vertical],shape.points[0][1-vertical]);
    if(!h){assert.match(shape.report,/Zero height/);continue}
    near(shape.edge.length,perimeter);
    if(!vertical&&b===12&&h===5)typeset(shape.edge.tex);
  }
});

test("0606 7.3b · peak, notch and scaled perimeter checked by tracing the original vertices",()=>{
  for(let l=1;l<=8;l++)for(let r=1;r<=8;r++)for(let h=1;h<=10;h++)for(let q=-8;q<=8;q++)for(let s=1;s<=5;s++){
    const p=cornerPlot([l,r,h,q,s]);
    assert.equal(p.valid,h+q>0);
    if(!p.valid){assert.match(p.report,/crosses the base/);continue}
    const {area,perimeter}=region(p.points.map(([x,y])=>[s*x,s*y]));
    near(p.area*s*s,area);near(p.edge.length*s,perimeter);
    if(s===1&&h===10)typeset(p.edge.tex);
    if(Math.abs(q)<h){
      const image=cornerPlot([l,r,h,-q,s]);
      near(p.edge.length,image.edge.length);
      near(p.area+image.area,2*(l+r)*h);
    }
  }
});
