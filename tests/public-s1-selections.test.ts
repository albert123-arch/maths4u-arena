import assert from "node:assert/strict";
import test from "node:test";
import {s1SelectionsDeck as deck} from "../src/lib/public-s1-selections-deck";
import {selectionsTrial,s1SelectionsLabs,type S1SelectionsModel} from "../src/lib/public-s1-selections-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.3 · compositions, named members and the multiplicity of a construction",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_count_selections",21,[
    56,[84,84],280,[252,5040],1,60,60,[300,600],0,120,105,21,246,396,100,[15,40,15],55,30,49,35,3,
    4,420,120,[2,70],[40,240],48,336,96,
    "A balanced team occurs four times.|A team with three artists occurs three times.|Counting by final composition avoids this overcount."
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"336/6")&&ok(7,"120/2")&&ok(26,"80/2","480/2")&&ok(27,"96/2"));
  assert(!ok(1,"336")&&!ok(2,"84","504")&&!ok(3,"70")&&!ok(4,"252","2520")&&!ok(5,"0"));
  assert(!ok(6,"16")&&!ok(7,"120")&&!ok(8,"300","1500")&&!ok(9,"1")&&!ok(10,"40"));
  assert(!ok(11,"60")&&!ok(12,"20")&&!ok(13,"252")&&!ok(14,"792")&&!ok(15,"125"));
  assert(!ok(16,"15","20","15")&&!ok(17,"30")&&!ok(18,"55")&&!ok(19,"42")&&!ok(20,"70"));
  assert(!ok(21,"4")&&!ok(22,"3")&&!ok(23,"120")&&!ok(24,"420")&&!ok(25,"3","70"));
  assert(!ok(26,"40","120")&&!ok(27,"59")&&!ok(28,"448")&&!ok(29,"90"));
});

function allTeams(n:number,k:number){
  const result:number[][]=[];
  const extend=(s:number[],start:number)=>{
    if(s.length===k){result.push(s);return;}
    for(let i=start;i<n;i++)extend([...s,i],i+1);
  };
  extend([],0);
  return result;
}
test("Enumerate all eligible subsets and count the possible marked pairs inside each",()=>{
  for(const name of Object.keys(s1SelectionsLabs) as S1SelectionsModel[]){
    const {fields,result}=s1SelectionsLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=selectionsTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.roles){
        const teams=allTeams(k,z);
        assert.equal(t.subsets,allTeams(k,k-z).length);
        assert.equal(t.plans,teams.reduce((s,r)=>s+(c===0?1:c===1?r.length:r.length*(r.length-1)),0));
      }else if(t.named){
        const teams=allTeams(c,k).filter(r=>{
          const x=r.includes(0),y=r.includes(1);
          return [!x&&!y,x!==y,x&&y,!(x&&y),x===y,x||y,x&&!y][z];
        });
        assert.equal(t.memberCount,teams.length);
      }else{
        const teams=allTeams(t.a+t.b,k),left=teams.map(r=>r.filter(i=>i<t.a).length);
        const keep=left.filter(x=>t.split?x===z:t.copies?x>0&&x<k:c===6?x>=z&&k-x>=z:c%2===0?x>=z:x<=z);
        assert.equal(t.accepted,keep.length);
        assert.equal(t.excluded,teams.length-keep.length);
        assert.equal(t.terms.reduce((n,r)=>n+r.count,0),teams.length);
        if(t.copies){
          const marks=teams.map(r=>r.reduce((s,i)=>s+(i<t.a?r.filter(j=>j>=t.a).length:0),0));
          assert.equal(t.constructions,marks.reduce((s,m)=>s+m,0));
          assert.equal(t.uniform,new Set(marks.filter(Boolean)).size===1);
          assert.equal(t.factor,marks[left.indexOf(z)]??0);
        }
      }
    }
  }
});
