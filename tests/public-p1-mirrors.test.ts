import assert from "node:assert/strict";
import test from "node:test";
import {p1MirrorsDeck as deck} from "../src/lib/public-p1-mirrors-deck";
import {mirrorTrial,p1MirrorsLabs,type P1MirrorsModel} from "../src/lib/public-p1-mirrors-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 2.4 · equal-scale reflection, inverse branches, intercepts, open ends and asymptotes",()=>{
  checkAdvancedHour(deck,"p1","orig_functions_inverse_graphs",21,[
    [5,-3],4,[-2,-2],50,"Use equal axis scales and label y = x|Keep points on y = x fixed|Swap the coordinates of every point",
    -.5,[2,4],"~y=-(x+1)/2~",-1,0,"The two graphs coincide|The point (1, 3) lies on both graphs|Only (2, 2) is fixed by reflection",
    2,"(0, 0)|(1, 1)|(4, 2)",[-1,1],"~y=-1-\\sqrt{x+2},\\ x\\ge-2~",[2,1],4,
    [-3,-2],"~0<x\\le4~",0,"(−1, 0)|(0.25, 0.5)","Its domain is ~{-1}<x\\le3~|Its range is ~{-1}\\le y<1~|It contains (3, −1)",
    [-2,1],[1,2],"Below y = −2","The graph is its own reflection|The inverse excludes x = 1",0,-1,[4,-2],[1,-2]
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"5","-3")&&ok(6,"-1/2")&&ok(18,"-3","-2"));
  assert(!ok(1,"-3","5")&&!ok(4,"25")&&!ok(6,"1/2")&&!ok(16,"1","2")&&!ok(17,"-4")&&!ok(30,"-2","1"));
});

test("Selected samples and endpoints obey the swapped relation including exclusions",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(p1MirrorsLabs) as P1MirrorsModel[]){
    const [[,l,r],[,a,b]]=p1MirrorsLabs[model].fields;
    for(let t=l;t<=r;t++)for(let i=a;i<=b;i++){
      const {graph:g,x,y,closed,midpoint:m}=mirrorTrial(model,[t,i,2,2]);
      if(g)katex.renderToString(g.tex,{throwOnError:true,strict:"error"});
      if(y===null){
        assert(g?.gap&&x===g.gap[0]&&t===0&&!closed&&m===null);
        continue;
      }
      assert(m!==null&&Math.abs(x)<=6&&Math.abs(y)<=6);
      near(x-m,m-y);
      if(g)near(y,g.f(x));
      if(model==="p1SwapPair")assert.deepEqual([x,y],[t,i]);
      else if(model==="p1MirrorLine"){
        near(x,[(y-1)/2,4-y,2*y+4,-(y+1)/2,y-2][i-1]);
      }else if(model==="p1MirrorRoot"){
        assert.equal(g?.one,i!==5);
        if(i===5)near(x*x,y);
        else near(x,[Math.sqrt(y),1+Math.sqrt(y+1),-1-Math.sqrt(y+2),Math.sqrt(4-y)][i-1]);
      }else if(model==="p1MirrorEnds"){
        assert.equal(closed,t===0?[false,true,false,true][i-1]:t===4?i===1:true);
        near(x,[(y-1)/2,2-y,Math.sqrt(y+2)-1,1-Math.sqrt(y+1)][i-1]);
        assert.equal(g?.ends.length,2);
      }else{
        const [h,k,c]=[[1,-2,3],[-2,1,-2],[1,1,2],[0,0,-4]][i-1];
        assert.deepEqual(g?.gap,[h,k]);
        near((x-h)*(y-k),c);
        assert.notEqual(y,k);
      }
    }
  }
});
