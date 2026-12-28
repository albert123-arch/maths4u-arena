import assert from "node:assert/strict";
import test from "node:test";
import {s1InverseBinomialDeck as deck} from "../src/lib/public-s1-inverse-binomial-deck";
import {inverseBinomialTrial,s1InverseBinomialLabs,type S1InverseBinomialModel} from "../src/lib/public-s1-inverse-binomial-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 7.2 · distinguish counts, spreads, reflected roots and integer boundaries",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_bg_inverse_binomial",21,[
    "6,21/5","14,21/5",[4,2],"192/25",[0,0],"1/4,8","1/4,12","No such count","5/8,16/5","8,1/2",
    "1/5,4/5","4/5,16","15/4,1/2","0|1.6|2.5","1/5,5",3,4,5,5,[3,2],"37/256","7,9/256",[7,8],"7/32",
    5,9,5,"1/3,18","3/10,6",11
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"14","4.2")&&ok(4,"7.68")&&ok(9,"0.625","3.2")&&ok(12,".8","16")&&ok(24,"56/256"));
  assert(!ok(1,"6","6")&&!ok(2,"6","4.2")&&!ok(3,"4","4")&&!ok(4,"48/25")&&!ok(5,"12","0"));
  assert(!ok(6,"3/4","8")&&!ok(7,"1/2","6")&&!ok(9,"5/8","3")&&!ok(10,"8","2"));
  assert(!ok(11,"1/5")&&!ok(12,".2","4")&&!ok(13,"15/2","1/2")&&!ok(15,".8","20"));
  assert(!ok(16,"4")&&!ok(17,"3")&&!ok(18,"4")&&!ok(19,"6")&&!ok(20,"3","3"));
  assert(!ok(21,"9/256")&&!ok(22,"6","37/256")&&!ok(23,"7","7")&&!ok(24,"37/256"));
  assert(!ok(25,"4")&&!ok(26,"8")&&!ok(27,"6")&&!ok(28,"2/3","9")&&!ok(29,".7","14")&&!ok(30,"10"));
});

test("Independent moment recurrence and exact event boundaries for every control combination",()=>{
  const number=(s:string)=>{const [a,b=1]=s.split("/").map(Number);return a/b;};
  const row=(n:number,a:number,b:number)=>{
    let distribution=[1];
    for(let i=0;i<n;i++){
      const prev=distribution;
      distribution=Array.from({length:i+2},(_,r)=>(prev[r]??0)*(b-a)+(prev[r-1]??0)*a);
    }
    return distribution;
  };
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(s1InverseBinomialLabs) as S1InverseBinomialModel[]){
    const {fields,result}=s1InverseBinomialLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=inverseBinomialTrial(key,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.moments||t.twins){
        const q=t.moments&&k?1-i/10:i/10;
        const weights=row(t.n,q,1),mean=weights.reduce((a,w,x)=>a+x*w,0);
        const variance=weights.reduce((a,w,x)=>a+w*(x-mean)**2,0);
        near(mean,number(t.mean));near(variance,number(t.variance));near(t.sd,Math.sqrt(variance));
        if(t.twins){
          const roots=[1,2,3,4,5,6,7,8,9].filter(r=>Math.abs(t.n*r*(10-r)/100-variance)<1e-8);
          assert.deepEqual(t.roots,roots);
          assert.deepEqual(t.allowed,roots.filter(r=>[true,t.n*r/10<=t.n/2,t.n*r/10>t.n/2][k]));
        }
      }else if(t.recover){
        const spread=k?(i/4)**2:i/4;
        const n=Array.from({length:576},(_,a)=>a+1).find(n=>n>=j&&Math.abs(j*(1-j/n)-spread)<1e-9);
        assert.equal(t.valid,n!==undefined);
        if(n){assert.equal(number(t.count),n);near(number(t.probability),j/n);}
      }else{
        const possible:number[]=[];
        for(const {x,w,b,pass} of t.points){
          const base=[2,4,3,5][j],numer=t.cut?row(8,j,4).slice(x).reduce((a,y)=>a+y,0):row(x,1,base)[0];
          const chance=t.cut?numer/4**8:k<2?1-numer/base**x:numer/base**x;
          near(chance,w/b);
          const target=t.cut?[1/4,1/10,1/20,9/256][k]:(k<2?[7/8,3/4,8/9,9/10]:[1/8,1/4,1/9,1/10])[j];
          const meets=t.cut?chance<=target:k%2?chance>target:chance>=target;
          assert.equal(pass,meets);
          if(meets)possible.push(x);
        }
        assert.equal(t.best,t.trials&&k>1?Math.max(...possible):Math.min(...possible));
      }
    }
  }
});
