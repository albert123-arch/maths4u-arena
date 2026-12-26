import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCubicGraphsDeck as deck} from "../src/lib/public-am-cubic-graphs-deck";
import {amCubicGraphsLabs,cubicData,cubicPieces,type AmCubicGraphsModel} from "../src/lib/public-am-cubic-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" ≠ "+b);
const model=(n:number,view=0)=>{
  const q=deck.fullLesson[n-1];
  return cubicData(q.model as AmCubicGraphsModel,[...q.seed.slice(0,6),view]);
};

test("0606 4.4 · exact checks, independent labels, timed lesson and reading links",()=>{
  checkAdditionalHour(deck,"equations-inequalities-graphs-cubic-sketches",21,[
    [-3,-1,4],-12,"-2,3/2,4",3,"~(1/2,0)~","Left up, right down",-6,"~x<-2~|~1<x<4~",6,[6,-6],
    3,"Touches from below","Crosses downwards with a horizontal tangent",[-1,3],1,
    3,-2,"~(2,20)~",3,[-6,18],-2,[-8,8],"~-2<x<1~|~x>3~",[-3,2],"Flat minimum",[-4,4],6,
    "1/2,-6",-6,[-2,3,12]
  ]);
  const good=(n:number,...vals:string[])=>assess(deck.fullLesson[n-1],vals).correct;
  assert(good(3,"6/4","4","-2")&&!good(3,"3","4","-2"));
  assert(!good(8,"~x<-2~")&&!good(10,"-6","6"));
  assert(!good(24,"2","-3")&&!good(26,"4"));
  assert(good(28,"0.5","-6")&&!good(28,"-6","1/2"));
  assert(!good(30,"-2","3","-12"));
});

test("0606 4.4 · intercepts, multiplicity and reflection of all permitted triples",()=>{
  for(let a=-4;a<=4;a+=0.5)for(let b=a;b<=4;b+=0.5)for(let c=b;c<=4;c+=0.5){
    for(const k of [-4,1,3]){
      const v=[c,a,b,Math.abs(k),Number(k<0),-1.5];
      const d=cubicData("amCubicAxes",[...v,0]),fold=cubicData("amCubicFold",[...v,1]);
      if(k===-4)katex.renderToString(d.formula,{throwOnError:true,strict:"error"});
      assert.equal(d.contacts.length,new Set([a,b,c]).size);
      assert.deepEqual(d.roots,[a,b,c]);
      near(d.value(0),-k*a*b*c);
      near(fold.value(0),Math.abs(k*a*b*c));
      for(const {count,x,action} of d.contacts){
        near(d.f(x),0);
        assert.equal(count,[a,b,c].filter(t=>t===x).length);
        assert.equal(d.f(x-0.125)*d.f(x+0.125)<0,action!=="Touches");
        assert.equal(d.slope(x)===0,count!==1);
        const contact=fold.contacts.find(p=>p.x===x)!;
        assert.equal(contact.action,["Corner","Smooth touch","Flat minimum"][count-1]);
      }
      for(const x of d.turning){
        near(3*x*x-2*(a+b+c)*x+(a*b+a*c+b*c),0);
        assert(d.low<d.f(x)&&d.f(x)<d.high);
        assert(fold.low<d.f(x)&&fold.high>Math.abs(d.f(x)));
      }
      for(const x of [-3.5,-1.5,0,1,2.5]){
        const p=k*(x**3-(a+b+c)*x*x+(a*b+a*c+b*c)*x-a*b*c);
        near(d.value(x),p);
        near(fold.value(x),Math.abs(p));
      }
    }
  }
});

test("0606 4.4 · exact cubic Bézier arcs remain correct at and between all roots",()=>{
  for(const q of deck.fullLesson){
    const d=model(q.n);
    assert.equal(amCubicGraphsLabs[q.model as AmCubicGraphsModel].result(q.seed),d.report);
    for(const fold of [true,false])for(const [lo,hi] of [[-6,6],[-1,3],[0,1]]){
      const segments=cubicPieces(d,lo,hi,fold);
      assert.equal(segments.length,1+d.contacts.filter(p=>p.x>lo&&p.x<hi).length);
      for(const {l,r,left,right,start,end} of segments)for(let i=0;i<=20;i++){
        const t=i/20,u=1-t,y=start*u**3+3*left*t*u*u+3*right*t*t*u+end*t**3;
        const exact=d.f(l*u+r*t);
        near(y,fold?Math.abs(exact):exact);
      }
    }
  }
});

test("0606 4.4 · scale recovery needs a non-zero product and folds preserve distance",()=>{
  for(const [n,x,y,k] of [[16,0,24,3],[17,3,-24,-2],[18,2,20,2],[21,1,36,-2],[29,0,-12,-3]]){
    const d=model(n,1);
    assert(d.comparison);
    near(y/d.base(x),k);
    for(const r of d.roots)near(d.base(r),0);
    const adjusted=cubicData("amCubicScale",[...d.roots,Math.abs(k),Number(k<0),x,1]);
    near(adjusted.value(x),y);
    assert(adjusted.low<y&&y<adjusted.high);
  }
  assert.equal(model(22,0).value(2),-8);
  assert.equal(model(22,2).value(2),8);
  assert.equal(model(30,2).value(0),12);
  assert.deepEqual(model(30,2).contacts.map(p=>p.action),["Smooth touch","Corner"]);
});

test("0606 4.4 · six disjoint intervals bracket the six crossings of the comparison line",()=>{
  const d=model(27,3),p=(x:number)=>d.value(x)-2;
  assert(d.fold&&d.high>2);
  for(let x=-3;x<3;x++)assert(p(x)*p(x+1)<0);
  assert.deepEqual(model(27,2).contacts.map(c=>c.action),["Corner","Corner","Corner"]);
});
