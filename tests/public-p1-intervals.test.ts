import assert from "node:assert/strict";
import test from "node:test";
import {p1IntervalsDeck as deck} from "../src/lib/public-p1-intervals-deck";
import {searchTrial,angleWindow,p1IntervalsLabs,type P1IntervalsModel} from "../src/lib/public-p1-intervals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 5.4 · preserve boundaries, repeated contacts and both zero factors",()=>{
  checkAdvancedHour(deck,"p1","orig_trigonometry_equations",21,[
    [30,150],[-120,120],0,"135.57",[-90,90,270],1,[0,1],2,[-120,60],"-1/6,5/6","−180°|0°",[-75,105],
    [15,75],"-5/6,-1/6,1/6,5/6",6,160,"~(-330^\\circ,210^\\circ]~",[-15,45,165],[-90,0,90],0,5,
    [0,180],[90,210,270,330],2,"0°|180°","1/2,3/2",[0,60,180,300],[0,90],"-5/12,7/12",[-30,60,150]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(5,"270","90","-90")&&ok(10,"5/6","-1/6")&&ok(14,"5/6","-1/6","-5/6","1/6"));
  assert(!ok(1,"30")&&!ok(4,"135.570")&&!ok(5,"-90","90")&&!ok(7,"-1","0"));
  assert(!ok(18,"-15","45","45")&&!ok(19,"0","90","180")&&!ok(27,"60","300")&&!ok(29,"-1/4","3/4"));
});

test("Find every root without relying on the diagram or on a principal inverse alone",()=>{
  const rad=Math.PI/180;
  const close=(x:number,y:number)=>Math.abs(x-y)<1e-8;
  for(const model of Object.keys(p1IntervalsLabs) as P1IntervalsModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1IntervalsLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=searchTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      const f=[Math.sin,Math.cos,Math.tan][d.fn];
      const good=(x:number)=>close(f((d.b*x+d.c)*rad),d.level)||d.both&&close([Math.sin,Math.cos][i](x*rad),0);
      assert.equal(new Set(d.all).size,d.all.length);
      for(const x of d.all){
        assert(good(x));assert((x>d.lo||x===d.lo&&d.left)&&(x<d.hi||x===d.hi&&d.right));
      }
      if(d.cuts){
        const perTurn=Math.abs(k)>10?0:Math.abs(k)===10?1:2;
        const duplicate=j===2&&good(d.hi)?1:0;
        assert.equal(d.all.length,perTurn*(d.hi-d.lo)/360+duplicate);
      }else{
        const checks=[];
        for(let m=d.lo*2+(d.left?0:1);m<=d.hi*2-(d.right?0:1);m++)if(good(m/2))checks.push(m/2);
        assert.deepEqual(d.all,checks,model+" "+[k,i,j]);
      }
      if(d.b<0){assert.equal(d.first,d.right);assert.equal(d.last,d.left)}
      if(d.both)assert.deepEqual(d.omitted,d.all.filter(x=>!d.roots.includes(x)));
    }
  }
  const w=angleWindow(0,-1/3,2,0,-180,180,false,false);
  assert.equal(w.roots.length,4);
  for(const x of w.roots)assert(close(Math.sin(2*x*rad),-1/3));
});
