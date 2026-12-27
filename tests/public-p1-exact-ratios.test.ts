import assert from "node:assert/strict";
import test from "node:test";
import {p1ExactRatiosDeck as deck} from "../src/lib/public-p1-exact-ratios-deck";
import {exactTrial,p1ExactRatiosLabs,type P1ExactRatiosModel} from "../src/lib/public-p1-exact-ratios-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 5.1 · exact triangles, signed rays, principal values and compositions",()=>{
  checkAdvancedHour(deck,"p1","orig_trigonometry_ratios",21,[
    [4,48],"~\\sqrt3/3~",5,1,"Sine of an acute angle|Tangent of an acute angle",[-1,1],1,"~-\\sqrt3/2~",
    "~3\\pi/2~|~-\\pi/2~|~5\\pi/2~",2,"-4/5,3/5","4/3","The sine is −1.|The cosine is 0.|The tangent is undefined.","12/13","3/5,-3/4",
    -30,"5/6",-60,"~\\cos^{-1}(-1)~|~\\tan^{-1}(4)~|~\\sin^{-1}(1)~","-36.87",30,135,"-1/6",
    "The inner tangent is undefined.","-1/4,1/4","4/5","−90°|45°|90°",0,120,"-5/13"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(11,"-0.8","0.6")&&ok(14,"24/26")&&ok(15,"0.6","-0.75")&&ok(25,"-0.25","0.25"));
  assert(!ok(6,"1","-1")&&!ok(11,"3/5","-4/5")&&!ok(16,"210")&&!ok(20,"-36.870"));
  assert(!ok(21,"150")&&!ok(22,"-135")&&!ok(23,"5/6")&&!ok(29,"240")&&!ok(30,"5/13"));
});

test("Read the marked directions and invert only on the specified branch",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  const read=(s:string)=>{
    const [num,den]=s.replace("−","-").split("/");
    return (num.startsWith("-")?-1:1)*(num.includes("√")?Math.sqrt(Number(num.split("√")[1])):Math.abs(Number(num)))/Number(den||1);
  };
  const pi=Math.PI;
  for(const model of Object.keys(p1ExactRatiosLabs) as P1ExactRatiosModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1ExactRatiosLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=exactTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      if(d.proof||d.direction||d.fold){
        const t=d.norm*pi/180;
        near(d.x,Math.cos(t));near(d.y,Math.sin(t));
        near(read(d.ratios[0]),d.y);near(read(d.ratios[1]),d.x);
        if(!d.x)assert.equal(d.ratios[2],"not defined");
        else near(read(d.ratios[2]),Math.tan(t));
        if(d.proof){
          const h=i===1?k:k*Math.sqrt(3);
          near(Math.hypot(k,h)*d.y,i===2?h:k);
        }
      }
      if(d.point){
        near(d.n,k*k+i*i);assert.equal(d.valid,k!==0||i!==0);
        if(!k&&i)assert.match(d.report,/Tangent not defined/);
        if(!d.valid)assert.match(d.report,/No direction/);
      }
      if(d.principal||d.fold){
        const possible=d.fold?i!==2||d.norm%180!==90:i===2||Math.abs(k)<6;
        assert.equal(d.valid,possible);
        if(!possible){assert.equal(d.result,null);continue}
        assert(d.input!==null&&d.result!==null);
        const t=d.result;
        if(i===0)assert(Math.abs(t)<=pi/2);
        if(i===1)assert(t>=0&&t<=pi);
        if(i===2)assert(Math.abs(t)<pi/2);
        near([Math.sin,Math.cos,Math.tan][i](t),d.input);
        if(d.fold)near(read(d.ratios[i]),d.input);
      }
    }
  }
});
