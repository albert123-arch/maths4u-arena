import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amProductSystemsDeck as deck} from "../src/lib/public-am-product-systems-deck";
import {productSystem,type AmProductSystemsModel} from "../src/lib/public-am-product-systems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const card=deck.fullLesson[n-1];
  return productSystem(card.model as AmProductSystemsModel,card.seed);
};
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);

function check(d:ReturnType<typeof productSystem>,count:number){
  assert.equal(d.infinite,count===Infinity);
  assert.equal(d.points.length,d.infinite?0:count);
  assert.equal(new Set(d.points.map(p=>p.X+","+p.Y)).size,d.points.length);
  for(const {x,y} of d.points){
    if(d.chain){
      near(x*y,d.n);
      near(x*y*(d.swap?x:y)**d.gap,d.p);
    }else{
      if(d.circle)near(x*x+y*y,d.n);else near(x+y,d.s);
      if(d.ratio){
        assert(x*y!==0);
        near(x/y+y/x,d.p/d.n);
        assert(d.slopes.some(t=>Math.abs(t-x/y)<1e-8));
      }else near(x*y,d.p);
    }
  }
}

test("0606 5.1b · all sign branches, valid domains, exact answers and complete sets",()=>{
  checkAdditionalHour(deck,"quadratics-simultaneous-nonlinear-systems",21,[
    [3,8,8,3],[-9,2,2,-9],[-4,-4],"~(-6,0)~|~(0,-6)~",[-11,0],[49,9],
    "~(-3,2)~|~(-2,3)~|~(2,-3)~|~(3,-2)~",[3,-4],[-4,-4,4,4],[-2,0],[-5,2],[-4,-2],
    "-3/2,4","5/3,3",0,"Both coordinate axes",[3,6,6,3],[-5,10,10,-5],"-7/2,-7/2",[-7,0],
    "~(u,-u)~ for every real ~u\\ne0~","-8,-3/2","-18,-2/3",[-4,-2,4,2],[3,-9],[-4,0],
    "~(-3\\sqrt{2},-\\sqrt{2})~|~(3\\sqrt{2},\\sqrt{2})~",[-4,-2,2,4],"-5/2,-4",[-4,6,6,-4]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"3","8")&&!good(2,"-9","-9","2","2"));
  assert(!good(4,"~(0,-6)~")&&!good(7,"~(2,-3)~","~(3,-2)~"));
  assert(good(14,"10/6","3")&&!good(14,"1.67","3"));
  assert(!good(21,"~(u,-u)~ for every real ~u~")&&!good(22,"-1.5","-8"));
  assert(good(23,"-18","-4/6")&&!good(24,"4","2"));
  assert(good(28,"4","-4","-2","2")&&!good(28,"4","-4","4","-2"));
  assert(!good(30,"6","-4","-4","6"));
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    for(const tex of [...d.lines,...d.work,...d.points.map(p=>"("+p.X+",\\ "+p.Y+")")]){
      katex.renderToString(tex,{throwOnError:true,strict:"error"});
    }
  }
});

test("0606 5.1b · every sum and product respects the maximum product and both axes",()=>{
  for(let s=-12;s<=12;s++)for(let p=-24;p<=24;p++){
    const d=productSystem("amPairSum",[s,p,2]),max=(s/2)**2;
    check(d,p>max?0:p===max?1:2);
    if(d.points.length===2){
      const [u,v]=d.points;
      near(u.x,v.y);near(u.y,v.x);
      assert(u.x<v.x);
    }
    if(!p)assert(d.points.every(v=>!v.x||!v.y));
  }
});

test("0606 5.1b · the sum of squares bounds the magnitude of twice the product",()=>{
  for(let n=0;n<=50;n++)for(let p=-24;p<=24;p++){
    const d=productSystem("amPairSquares",[n,p,2]),bound=2*Math.abs(p);
    check(d,n<bound?0:n===bound?n?2:1:4);
    for(const {x,y} of d.points){
      assert(d.points.some(q=>q.y===x&&q.x===y));
      assert(d.points.some(q=>q.x===-x&&q.y===-y));
    }
  }
  assert.deepEqual(problem(9).points.map(v=>[v.X,v.Y]),[["-4","-4"],["4","4"]]);
  assert.equal(problem(10).points.length,0);
  assert.deepEqual(problem(28).points.map(v=>v.x),[-4,-2,2,4]);
});

test("0606 5.1b · changing the squared factor exchanges the coordinates, including zero cases",()=>{
  for(let p=-12;p<=12;p++)for(let q=-36;q<=36;q++){
    const d=productSystem("amPairDivision",[p,q,0,2]),e=productSystem("amPairDivision",[p,q,1,2]);
    const count=p&&q?1:!p&&!q?Infinity:0;
    check(d,count);check(e,count);
    assert.deepEqual(d.points.map(v=>[v.X,v.Y]),e.points.map(v=>[v.Y,v.X]));
  }
  assert.equal(problem(13).points[0].X,"-3/2");
  assert.equal(problem(14).points[0].X,"5/3");
  assert(problem(16).infinite);
});

test("0606 5.1b · reciprocal ratios never include the origin or divide by a zero sum",()=>{
  for(let a=1;a<=6;a++)for(let b=-15;b<=15;b++)for(let s=-12;s<=12;s++){
    const d=productSystem("amPairRatios",[a,b,s,2]);
    const count=s===0?b===-2*a?Infinity:0:Math.abs(b)>2*a?2:b===2*a?1:0;
    check(d,count);
    for(const t of d.slopes)near(t+1/t,b/a);
    if(d.slopes.length===2)near(d.slopes[0]*d.slopes[1],1);
  }
  assert.deepEqual(problem(18).points.map(p=>p.x),[-5,10]);
  assert.equal(problem(19).points[0].Y,"-7/2");
  assert(problem(21).infinite);
});

test("0606 5.1b · consecutive and alternate geometric terms have different sign constraints",()=>{
  for(let p=-12;p<=12;p++)for(let q=-36;q<=36;q++)for(const gap of [1,2]){
    const d=productSystem("amPairTerms",[p,q,gap,2]);
    check(d,!p&&!q?Infinity:!p||!q?0:gap===1?1:p*q>0?2:0);
    for(const {x,y} of d.points)near(x*y**(1+gap),q);
    if(d.points.length===2){
      near(d.points[0].x,-d.points[1].x);
      near(d.points[0].y,-d.points[1].y);
    }
  }
  assert.deepEqual(problem(27).points.map(v=>[v.X,v.Y]),[["-3\\sqrt{2}","-\\sqrt{2}"],["3\\sqrt{2}","\\sqrt{2}"]]);
});
