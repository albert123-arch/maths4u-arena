import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionMixedDeck as deck} from "../src/lib/public-fp1-induction-mixed-deck";
import {mixedTrial,fp1InductionMixedLabs,type FP1InductionMixedModel} from "../src/lib/public-fp1-induction-mixed-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.8 · Conjectures and mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_mixed",21,[
    [0,1,2],4,49,2,642,[34,2],"The term is eight times an integer plus two",1,8,[5,3],
    [3,1],15,-1,1,63,"The polynomial plus its derivative",6,20,20,1,
    "1/2",2,"Both numerator and denominator are strictly positive",[2,3],"It decreases strictly","1/10","Strictly between two and three",112,40,63
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0","1","4/2")&&ok(21,"0.5")&&ok(26,"2/20")&&ok(24,"2","3"));
  assert(!ok(6,"2","34")&&!ok(9,"0")&&!ok(13,"1")&&!ok(24,"3","2")&&!ok(26,"-0.1")&&!ok(30,"65"));
});

test("9231 FP1 7.8 · verify counterexamples, residue patterns, signed entries, product increments and invariant intervals",()=>{
  for(const key of Object.keys(fp1InductionMixedLabs) as FP1InductionMixedModel[]){
    const lab=fp1InductionMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof mixedTrial>=mixedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="plot"){
        assert.equal(p.focus,i);
        assert.equal(p.actual[i-1],1+(i-1)*2**i);
        assert.equal(p.claim[i-1]===p.actual[i-1],!j||i<=3);
        assert.equal(p.actual[i-1]-(p.actual[i-2]||0),i*2**(i-1));
      }else if(p.kind==="residues"){
        assert.equal(p.values[i],(4+j)*3**i-2);
        assert.equal(p.values[i]%p.divisor,j?i%2?5:3:2);
      }else if(p.kind==="matrices"){
        const a:number=2**(i+1),b:number=i%2?1:-1;
        assert.deepEqual(p.product,[a,0,a-b,b]);assert.equal(p.cell,2+j);
        assert.equal(+table.rows[i+1][1],a-b);
      }else if(p.kind==="compare"){
        let c=1,d=-2;
        for(let h=0;h<=i;h++){
          assert.equal(+table.rows[h][1],c+d*j+j*j);
          assert.equal(+table.rows[h][2],d+2*j);
          if(h===i)assert.equal(+p.left[1],c+d*j+j*j);
          c+=d;d+=2;
        }
        assert.equal(+p.right[1],c+d*j+j*j);
      }else{
        assert(p.kind==="bounds");assert.equal(p.focus,i);
        assert.equal(p.values[0],j?2.5:4);
        p.values.forEach((u,h)=>{
          assert(u>2&&u<=4);assert.equal(u>3,!j);
          assert(Math.abs(+table.rows[h][2]-(u-3))<.0000051);
          if(h){
            const prev=p.values[h-1];
            assert(Math.abs((u-3)*prev-2*(prev-3))<1e-12);assert.equal(u>prev,!!j);
          }
        });
      }
    }
  }
});
