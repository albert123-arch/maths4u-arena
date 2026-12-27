import assert from "node:assert/strict";
import test from "node:test";
import {p1MappingsDeck as deck} from "../src/lib/public-p1-mappings-deck";
import {mappingTrial,p1MappingsLabs,type P1MappingsModel} from "../src/lib/public-p1-mappings-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 2.1 · domain, actual range, inverse images and the order of two rules",()=>{
  checkAdvancedHour(deck,"p1","orig_functions_inverse",21,[
    [0,1,4],"One input has two different outputs",0,"Every input goes to 2|Each input goes to its negative",3,
    -7,22,5,"~2a+3~",6,-2,1,[-2,0,4],"~x>1~",[0,3,4],5,[0,9],"~0<y\\le9~",-2,"~0\\le y<4~",
    "~{-1}<y\\le7~","0|5|6",[-1,1],-1,"~f(x)=3x-4~|~g(x)=x^3~",22,3,[-2,-1,0],"~{-3}<y\\le6~",[-2,-3]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4","0","1")&&ok(17,"0","18/2")&&ok(23,"1","-1")&&ok(30,"-2","-3"));
  assert(!ok(1,"4","1","4")&&!ok(7,"-28")&&!ok(11,"2")&&!ok(17,"9","0")&&!ok(19,"2"));
  assert(!ok(23,"1","1")&&!ok(26,"3")&&!ok(30,"-3","-2"));
});

test("All arrow diagrams, domain tests and trace orders agree in both directions",()=>{
  const allow=[
    (x:number)=>x>=-2,(x:number)=>x!==1,(x:number)=>x>=-2&&x!==1,(x:number)=>x>=-2&&x!==1&&x<4,
    (x:number)=>x>1,(x:number)=>x>=-2&&x!==1&&x<2,(x:number)=>x>-2&&x<=4
  ];
  for(const model of Object.keys(p1MappingsLabs) as P1MappingsModel[]){
    const [[,lo,hi],[,,cases]]=p1MappingsLabs[model].fields;
    for(let j=1;j<=cases;j++)for(let i=lo;i<=hi;i++){
      const d=mappingTrial(model,[i,j,2]);
      if(d.kind==="arrows"){
        assert.equal(d.valid,[1,2,5].includes(j));
        assert.equal(d.one,j===2);
        if(!d.reverse)for(let y=0;y<=4;y++){
          const backward=mappingTrial("p1ReverseMap",[y,j,0]);
          assert(backward.kind==="arrows");
          assert.equal(d.matches.includes(y),backward.matches.includes(i));
        }
      }else if(d.kind==="domain"){
        assert.equal(d.valid,allow[j-1](i));
        katex.renderToString(d.formula,{throwOnError:true,strict:"error"});
      }else if(d.kind==="trace"){
        const f=(x:number)=>2*x+1,g=(x:number)=>x*x-3;
        assert.equal(d.y,(d.chain?[g(f(i)),f(g(i))]:[f(i),g(i),4-i,3*i])[j-1]);
      }else{
        const x=i/2;
        assert.equal(d.valid,[x>=-2&&x<=3,x>0&&x<=3,x>=-2&&x<2,x>-2&&x<2,x>=-2&&x<2,x>-1&&x<=3][j-1]);
        assert.equal(d.y,j<5?x*x:j===5?3-2*x:2+4*x-x*x);
        assert.equal(d.interval.range,["0 ≤ y ≤ 9","0 < y ≤ 9","0 ≤ y ≤ 4","0 ≤ y < 4","−1 < y ≤ 7","−3 < y ≤ 6"][j-1]);
      }
    }
  }
});
