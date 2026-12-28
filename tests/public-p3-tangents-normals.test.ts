import assert from "node:assert/strict";
import test from "node:test";
import {p3TangentsNormalsDeck as deck} from "../src/lib/public-p3-tangents-normals-deck";
import {tangentsNormalsTrial,p3TangentsNormalsLabs,type P3TangentsNormalsModel} from "../src/lib/public-p3-tangents-normals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 4.5 · contacts, normals and critical points",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_diff_applications",21,[
    [1,0],1,[1,2],3,"1/2",-3,"x = 0","3/2,-5/2",0,-8,
    [4,-4],4,[4,3],[3,2],[-2,2],[-1,1],"Local maximum","Stationary inflection","5/2",2,
    [1,2],[1,-2],-1,"-3/2",[-1,1],[-16,16],0,[-2,3],"4/5,-3/5",-1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,".5")&&ok(8,"1.5","-2.5")&&ok(15,"2","-2")&&ok(26,"16","-16")&&ok(29,".8","-.6"));
  assert(!ok(1,"0","1")&&!ok(2,"-1")&&!ok(3,"2","1")&&!ok(4,"4")&&!ok(5,"2"));
  assert(!ok(6,"1/3")&&!ok(8,"-2.5","1.5")&&!ok(9,"-4")&&!ok(10,"-9"));
  assert(!ok(11,"4","-3")&&!ok(12,"5")&&!ok(13,"4","-1")&&!ok(14,"2","3")&&!ok(15,"2","2"));
  assert(!ok(16,"-1")&&!ok(19,"-5/2")&&!ok(20,"-2")&&!ok(21,"2","1")&&!ok(22,"-1","-2"));
  assert(!ok(23,"0")&&!ok(24,"-2/3")&&!ok(25,"1","-1")&&!ok(26,"-2","2")&&!ok(27,"2"));
  assert(!ok(28,"3","-2")&&!ok(29,"-5/4","1")&&!ok(30,"1"));
});

test("9709 P3 4.5 · recover contact and perpendicularity from independent rates",()=>{
  for(const key of Object.keys(p3TangentsNormalsLabs) as P3TangentsNormalsModel[]){
    const {fields,result}=p3TangentsNormalsLabs[key];
    for(let p=fields[0][1];p<=fields[0][2];p++)
      for(let i=fields[1][1];i<=fields[1][2];i++)for(let j=fields[2][1];j<=fields[2][2];j++){
        const seed=[p,i,j,2],t=tangentsNormalsTrial(key,seed);
        assert.equal(result(seed),t.report);
        for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
        const h=1e-6,[a,b]=t.param(t.t-h),[c,d]=t.param(t.t+h);
        assert(Math.abs((c-a)/(2*h)-t.dx)<1e-7);
        assert(Math.abs((d-b)/(2*h)-t.dy)<1e-7);
        if(t.m===null)assert.equal(t.dx,0);
        else assert(Math.abs(t.m*t.x+t.intercept!-t.y)<1e-9);
        if(t.n===null)assert.equal(t.dy,0);
        else assert(Math.abs(t.n*t.x+t.normal!-t.y)<1e-9);
        if(t.n!==null&&t.m!==null)assert(Math.abs(t.m*t.n+1)<1e-8);
        if(t.match)assert.equal(t.contact,i===2*p&&j===-p*p);
        if(t.turning&&!t.dy)assert.equal(t.behaviour,t.x===0?"No sign change":t.x<0?"Local maximum":"Local minimum");
      }
  }
});
