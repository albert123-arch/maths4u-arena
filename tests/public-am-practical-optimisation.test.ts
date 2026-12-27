import assert from "node:assert/strict";
import test from "node:test";
import {amPracticalOptimisationDeck as deck} from "../src/lib/public-am-practical-optimisation-deck";
import {designTrial,amPracticalOptimisationLabs,type AmPracticalOptimisationModel} from "../src/lib/public-am-practical-optimisation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);

test("0606 14.8 · optimise within a physical or contractual domain",()=>{
  checkAdditionalHour(deck,"d1-optimisation",21,[
    "~x(24-2x)~","~0<x<14~",[8,16],18,[-8,4],"~8x+50/x~",[7,28],[4,16],8,
    "The cost falls up to 3 and rises after 3.",[12,432],"~(24-2x)(24-6x)~",[5,15],[6,3456],24,160,
    "~2x^2+108/x~",-56,[5,10],216,1,[6,2700],[6,5100],[2,-900],10,500,[2,10],16,20,[8,8700]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(9,"32/4")&&ok(18,"-112/2")&&ok(27,"10","2")&&ok(30,"8","8700"));
  assert(!ok(21,"1/0")&&!ok(24,"2")&&!ok(27,"10","10"));
  for(const [n,...a] of [[3,16,8],[4,144],[5,8,4],[7,7,49],[8,8,8],[9,40],[11,15,675],[13,15,5],
    [14,6,24],[15,8],[16,864],[18,56],[19,10,5],[20,6],[21,2],[22,6,27],[23,8,5500],[24,2,900],
    [25,5],[26,5],[27,6,10],[28,4],[29,5],[30,10,9100]])assert(!ok(n,...a.map(String)));
});

test("Every design respects the fixed quantity, derivative and global bounds",()=>{
  for(const model of Object.keys(amPracticalOptimisationLabs) as AmPracticalOptimisationModel[]){
    const {fields}=amPracticalOptimisationLabs[model];
    const cases=(seed:number[])=>{
      if(seed.length<fields.length-1){
        const [,a,b]=fields[seed.length];
        for(let i=a;i<=b;i++)cases([...seed,i]);
        return;
      }
      const d=designTrial(model,[...seed,2]);
      const {x,y,m,objective,bestX,best,derivative}=d;
      if(d.fence)close(2*x+y,4*m);
      if(d.trim)close(x*y,m*m);
      if(d.tray)close(2*x+y,6*m);
      if(d.tank)close(x*x*y,2*m**3);
      if(!d.profit)assert(x>0&&y>0);
      if(d.profit)assert.equal(d.allowed,x>=2&&x<=d.cap);
      const h=.00001;
      close(d.slope,(objective(x+h)-objective(x-h))/(2*h),1e-5);
      if(!d.profit||bestX>2&&bestX<d.cap)close(derivative(bestX),0);
      if(d.allowed)assert(d.trim||d.tank?d.value>=best-1e-7:d.value<=best+1e-7);
      if(d.k===d.lo){
        for(let i=1;i<=120;i++){
          const t=d.profit?2+i*(d.cap-2)/120:d.tray?3*m*i/121:d.fence?2*m*i/121:m*i/15;
          const sense=d.trim||d.tank?1:-1;
          assert(sense*(objective(t)-best)>=-1e-7);
          assert(sense*derivative(t)*(t-bestX)>=-1e-7);
        }
      }
    };
    cases([]);
  }
});

test("Starting designs, maximum profit and endpoint minima agree with the tasks",()=>{
  const q=(n:number)=>{
    const {model,seed}=deck.fullLesson[n-1];
    return designTrial(model as AmPracticalOptimisationModel,seed);
  };
  close(q(1).value,64);close(q(2).other(14),0);close(q(3).bestX,8);close(q(3).other(8),16);
  close(q(4).best-q(4).value,18);close(q(5).slope,-8);close(q(5).bestX,4);
  close(q(6).value,50);close(q(7).best,28);close(q(8).bestX,4);close(q(8).other(4),16);
  close(q(9).value-q(9).best,8);close(q(10).bestX,3);
  close(q(11).y,12);close(q(11).value,432);close(q(12).slope,-180);
  close(q(13).bestX,5);close(q(13).other(15),0);close(q(14).best,3456);close(q(15).bestX,4);
  close(q(16).best-q(16).value,160);close(q(17).x**2*q(17).y,54);close(q(18).slope,-56);
  close(q(19).bestX,5);close(q(19).other(5),10);close(q(20).best,216);close(q(21).y/(2*q(21).x),1);
  close(q(22).best,27);close(q(23).best,51);assert(!q(23).allowed);close(q(24).best,-9);
  assert.match(q(25).report,/Minimum −9 × £100 at 10 t/);close(q(26).objective(7)-q(26).best,5);
  assert.match(q(27).report,/Minimum 11 × £100 at 2 t and 10 t/);
  close(q(28).best,16);close(q(29).other(q(29).bestX),20);close(q(30).best,87);
});
