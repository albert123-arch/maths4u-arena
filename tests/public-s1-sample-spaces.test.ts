import assert from "node:assert/strict";
import test from "node:test";
import {s1SampleSpacesDeck as deck} from "../src/lib/public-s1-sample-spaces-deck";
import {dieTrial,probabilityLabel,sampleSpacesTrial,s1SampleSpacesLabs,type S1SampleSpacesModel} from "../src/lib/public-s1-sample-spaces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.1 · equiprobable outcomes, biased trials, event regions and independence",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_prob_sample_spaces",21,[
    "4,1/9","1/6","5/6","1/4,1/16","2/5","9/40,20","81,9/50","2/7,240/7",[300,1],
    "The first rate equals the model probability.|The rate after 600 rolls is below the model probability.",
    [7,3,9],"5/8","5/12,3/8",4,"29/36,1/2","1/6,1/6","They are mutually exclusive.|They are dependent.|Their union is certain.",
    "1/4,1/8","1/20","Mutually exclusive and independent","7/18","1/2","1/3","1/4","1/2","5/8",1,"11/12",[4,12],"1/12,1/12"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4","4/36")&&ok(4,"0.25","0.0625")&&ok(6,"0.225","20")&&ok(21,"14/36"));
  assert(!ok(1,"4","1/11")&&!ok(2,"3/11")&&!ok(3,"1/6")&&!ok(4,"1/7","1/7")&&!ok(5,"4/9"));
  assert(!ok(6,"1/6","27")&&!ok(7,"135","0.18")&&!ok(8,"1/3","40")&&!ok(9,"299","0"));
  assert(!ok(11,"12","8","4")&&!ok(12,"5/6")&&!ok(13,"5/8","3/8")&&!ok(14,"18")&&!ok(15,"11/36","1/2"));
  assert(!ok(16,"0","1/6")&&!ok(18,"1/4","1/4")&&!ok(19,"0"));
  assert(!ok(21,"1/3")&&!ok(22,"3/4")&&!ok(23,"1/6")&&!ok(24,"1/2")&&!ok(25,"1/3"));
  assert(!ok(26,"3/8")&&!ok(27,"9")&&!ok(28,"1/12")&&!ok(29,"8","12")&&!ok(30,"0","1/12"));
  assert.deepEqual(dieTrial(120,1,2),[18,24,18,15,18,27]);
  assert.deepEqual(dieTrial(600,1,2),[86,97,99,103,107,108]);
  assert.equal(dieTrial(600,5,1)[5],299);
  assert.equal(dieTrial(120,1,1)[5],20);
  assert.equal(dieTrial(600,1,1)[5],96);
});

test("Enumerate sector pairs and grid diagonals, reconcile all regions and extend each experiment",()=>{
  const total=(ns:number[])=>ns.reduce((s,x)=>s+x,0);
  for(const name of Object.keys(s1SampleSpacesLabs) as S1SampleSpacesModel[]){
    const {fields,result}=s1SampleSpacesLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=sampleSpacesTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.grid){
        let count=0;
        for(let i=2;i<=2*k;i++)if([i===z,i>=z,i<z][c])count+=k-Math.abs(k+1-i);
        assert.equal(count,t.good);
      }
      if(t.trial){
        const prior=dieTrial((z-1)*120,t.bias,c);
        assert.equal(total(t.observed),z*120);
        assert(t.observed.every((x,i)=>Number.isInteger(x)&&x>=prior[i]));
        assert(Math.abs(total(t.expected)-z*120)<1e-8);
        assert.equal(probabilityLabel(t.bias,5+t.bias),["1/6","2/7","1/2"][k]);
      }
      if(t.regions){
        assert.equal(total(t.pieces),t.n);
        assert(t.pieces.every(x=>x>=0));
        assert.equal(t.kept,[t.a+t.b-z,z,t.a+t.b-2*z,t.n-t.a-t.b+z,t.n-t.a,t.a-z,t.n-z][k]);
      }
      if(t.compare){
        const [x,y]=t.labels.reduce(([x,y],l)=>[x+Number(l.inA&&l.inB),y+Number(!l.inA&&l.inB)],[0,0]);
        assert.equal(t.independent,x===y);
        assert.equal(t.exclusive,x===0);
      }
      if(t.spinner){
        const sectors="R".repeat(z)+"B".repeat(k)+"G";
        let wins=0;
        for(const x of sectors)for(const y of sectors){
          if([x+y==="RR",(x==="R")!==(y==="R"),x===y,x!==y,x!=="R"&&y!=="R",x+y==="RB"||x+y==="BR"][c])wins++;
        }
        assert.equal(wins,t.win);
        assert.equal(total(t.cells.flat().map(u=>u.weight)),sectors.length**2);
      }
    }
  }
});
