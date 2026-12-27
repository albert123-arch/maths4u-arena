import assert from "node:assert/strict";
import test from "node:test";
import {p1DisguisedDeck as deck} from "../src/lib/public-p1-disguised-deck";
import {p1DisguisedLabs,inputTrial,type P1DisguisedModel} from "../src/lib/public-p1-disguised-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 1.6 · filter the levels of a substitution and recover all original inputs",()=>{
  checkAdvancedHour(deck,"p1","orig_quadratics_factorisation",21,[
    [-3,-2,2,3],[-2,2],[-3,0,3],2,"~x=\\pm\\sqrt5~|~x=\\pm\\frac{\\sqrt2}{2}~",
    [4,9],1,[.25,9],[2,11],0,19,[-1,0,2,3],[-5,-2,1],[-1,5],-2,"~x=-1,4~|~x=0,3~",
    [0,30,150,180],[60,180,300],[45,135,225,315],[30,150],3,"~\\alpha~|~180^\\circ+\\alpha~|~135^\\circ,315^\\circ~",
    [-1,1],"~x=\\dfrac{3\\pm\\sqrt5}{2}~",[-2,-.5,.5,2],1.5,4,
    "~x=\\pm\\sqrt7~",-1,[0,60,300]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2","-3","3","-2")&&ok(8,"9","1/4")&&ok(25,"1/2","-1/2","-2","2"));
  assert(!ok(1,"4","9")&&!ok(3,"3","3","-3")&&!ok(7,"9/4")&&!ok(8,"1/0","9"));
  assert(!ok(17,"360","30","150","180")&&!ok(29,"2")&&!ok(30,"360","60","300"));
});

test("All 30 substitutions preserve domain, multiplicity and exact bounds for each trial level",()=>{
  const close=(n:number,x:number)=>assert(Math.abs(n-x)<1e-8);
  for(const model of Object.keys(p1DisguisedLabs) as P1DisguisedModel[]){
    const lab=p1DisguisedLabs[model];
    for(let card=1;card<=lab.fields[1][2];card++){
      const ref=inputTrial(model,[0,card,0]);
      for(const text of [ref.substitution,ref.reduced])katex.renderToString(text,{strict:"error",throwOnError:true});
      assert.deepEqual(ref.answers,[...new Set(ref.answers)].sort((a,b)=>a-b));
      const accepted:number[]=[];
      for(let step=lab.fields[0][1];step<=lab.fields[0][2];step++){
        const d=inputTrial(model,[step,card,2]);
        const {u,form,map,inputs}=d;
        const count=(v:number)=>v<0?0:v===0?1:2;
        const expected=form==="tan"?2:form==="sin"||form==="cos"?count(1-u*u):
          form==="root"?Number(u>=0):form==="reciprocal"?count(u*u-4):count(4*u+d.p*d.p);
        assert.equal(inputs.length,expected);
        for(const x of inputs){
          const v=map(x);
          assert(v!==null);close(v,u);
          if(d.angle)assert(x>=0&&x<360);
          if(d.qualifies)accepted.push(x);
        }
        assert.equal(d.report,lab.result([step,card,0]));
      }
      assert.deepEqual(accepted.sort((a,b)=>a-b),ref.answers);
    }
  }
  const at=(model:P1DisguisedModel,i:number)=>inputTrial(model,[0,i,2]);
  assert.equal(at("p1AngleInputs",3).map(90),null);
  assert.equal(at("p1AngleInputs",3).map(270),null);
  assert.equal(at("p1RootInputs",7).map(-3),null);
  assert.equal(at("p1ReciprocalInputs",1).map(0),null);
  assert.deepEqual(at("p1SquareInputs",4).levels,[4]);
  assert.deepEqual(at("p1AngleInputs",7).answers,[0,60,300]);
  assert.deepEqual(at("p1RootInputs",5).answers,[]);
  assert.match(at("p1RootInputs",2).report,/1 distinct solution in total/);
  assert.deepEqual(at("p1InnerInputs",2).answers,[-5,-2,1]);
});
