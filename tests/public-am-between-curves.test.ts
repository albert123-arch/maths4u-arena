import assert from "node:assert/strict";
import test from "node:test";
import {amBetweenCurvesDeck as deck} from "../src/lib/public-am-between-curves-deck";
import {amBetweenCurvesLabs,betweenTrial,gapText} from "../src/lib/public-am-between-curves-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number,e=1e-8)=>assert(Math.abs(a-b)<e,a+" against "+b);
const read=(v:number)=>{
  const [n,d=1]=gapText(v).replace("−","-").split("/").map(Number);
  return n/d;
};

test("0606 14.13d · limits, order, signed pieces and exact areas",()=>{
  checkAdditionalHour(deck,"int-between-curves",21,[
    [-1,3],[5,2],1.25,"The graphs touch at x = 2.|The rule f is never lower than g.",[.5,1],
    4.5,"2,32/3","-125/6,125/6","58/3","~\\int_{-1}^1(1-x^2)\\,\\mathrm dx~",
    "8,64/3","32/3","4/3","The height decreases linearly from 4 to 0.","1/12",
    "-3/2,31/6","16/3,7/3","0,16/3","4/3","1,25/12","34/3",
    [4,8],"5/12,8/3","5/37","The graphs exchange order at 1.|The two areas add to ~1/2~.",
    "~\\int_{-1}^0 h\\,\\mathrm dx-\\int_0^5 h\\,\\mathrm dx~","128/3,148/3",4.5,44,"1,71/6"
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(5,"1/2","1")&&ok(8,"-250/12","125/6")&&ok(15,"2/24")&&ok(24,"10/74"));
  assert(!ok(24,"5/0")&&!ok(23,"37/12")&&!ok(21,"11.333"));
  for(const [n,...a] of [[1,3,-1],[2,3,2],[3,-5/4],[5,1,.5],[6,-4.5],[7,-2,32/3],[8,125/6,125/6],
    [9,8],[11,8,32/3],[12,-32/3],[13,0],[15,1/3],[16,1.5,31/6],[17,16/3,-7/3],
    [18,1,16/3],[19,2/3],[20,0,25/12],[21,32/3],[22,4,0],[23,5/12,-8/3],[24,5/32],
    [27,128/3,36],[28,9],[29,44/3],[30,1,32/3]])assert(!ok(n,...a.map(String)));
});

test("A strip retains its height under subtraction and order reversal at every setting",()=>{
  for(const model of Object.keys(amBetweenCurvesLabs) as (keyof typeof amBetweenCurvesLabs)[]){
    for(let i=1;i<=amBetweenCurvesLabs[model].fields[1][2];i++){
      let previous=0;
      for(let k=0;k<=12;k++){
        const d=betweenTrial(model,[k,i,0,0,2]);
        assert(d.area>=previous-1e-9);previous=d.area;
        for(const t of d.contacts){
          close(d.f(t),d.g(t));
          assert.equal(d.difference(t-.01)*d.difference(t+.01)>0,d.touches.includes(t));
          assert.equal(Number.isInteger(12*(t-d.a)/(d.b-d.a)),true);
        }
        for(const flat of [0,1])for(const swap of [0,1]){
          const p=betweenTrial(model,[k,i,flat,swap,1]);
          close(p.net,swap?-d.net:d.net);close(p.area,d.area);
          for(const v of [p.net,p.area,p.x,p.f(p.x),p.g(p.x),p.difference(p.x)])close(read(v),v);
          if(flat)close(p.rightCurve(p.x),0);
          close(p.leftCurve(p.x)-p.rightCurve(p.x),p.difference(p.x));
          close(p.difference(p.x),(p.primitive(p.x+.00001)-p.primitive(p.x-.00001))/.00002,1e-6);
        }
        for(const {left,right,change} of d.pieces){
          const step=(right-left)/60;
          let sum=0;
          for(let j=0;j<=60;j++){
            const t=left+j*step,h=d.f(t)-d.g(t);
            assert(h*Math.sign(change)>=-1e-8);
            sum+=(j===0||j===60?1:j%2?4:2)*h;
          }
          close(change,step*sum/3);close(read(change),change);
        }
      }
    }
  }
});

test("Every initial pair gives the stated contact, strip length or independent signed pieces",()=>{
  const data=(n:number)=>{
    const q=deck.fullLesson[n-1];
    return betweenTrial(q.model as keyof typeof amBetweenCurvesLabs,q.seed);
  };
  assert.deepEqual([1,2,3,4,5].map(n=>data(n).contacts),[[-1,3],[-2,1],[],[2],[.5,1]]);
  close(data(2).f(0),5);close(data(2).difference(0),2);
  close(data(3).difference(data(3).x),5/4);assert.equal(data(4).side,"touch");
  assert.equal(data(5).side,"g higher");
  for(const [j,expected] of [
    [9/2],[32/3],[-125/6],[58/3],[-4/3],[64/3],[-32/3],[-4/3],[4],[-1/12],
    [-10/3,11/6],[16/3,-7/3],[16/3],[-2/3,20/3],[-2/3,17/12],[5/3,-1/3,28/3],
    [4,-4],[5/12,-8/3],[5/6,-16/3],[1/4,-1/4],[11/12,-875/12],[20/3,-128/3],[-9/2],[-44/3],[45/4,-7/12]
  ].entries()){
    const p=data(j+6);
    close(p.edge,p.b);assert.equal(expected.length,p.pieces.length);
    p.pieces.forEach((piece,i)=>close(piece.change,expected[i]));
  }
});
