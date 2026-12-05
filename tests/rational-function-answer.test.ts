import test from "node:test";
import assert from "node:assert/strict";
import {sameRationalFunction} from "../src/lib/rational-function-answer";
import {checkExact} from "../src/lib/exact-answer";
test("summation answers accept equivalent sums of fractions, grouping, exact decimals and TeX",()=>{
 for (const answer of ["9/2-3/(n+1)-3/(n+2)","3n(3n+5)/(2(n+1)(n+2))","4.5-3/(n+1)-3/(n+2)","3/2*(3-2/(n+1)-2/(n+2))"])
  assert(sameRationalFunction(answer,"9/2-3/(n+1)-3/(n+2)","n"),answer);
 assert(sameRationalFunction("\\frac{n}{n+1}","1-1/(n+1)","n"));
 assert(!sameRationalFunction("3-2/(n+1)","3-2/(n+1)-2/(n+2)","n"));
 assert(sameRationalFunction("-(n+1)^2/2","-n^2/2-n-1/2","n"));
});
test("rational expressions reject unsupported syntax, zero divisors and unbounded workloads",()=>{
 for(const input of ["n/0","0/0","1/(n-n)","n^25","n^(-7)","n+m","sqrt(n)","sin(n)","globalThis.alert(1)","(".repeat(30)+"1"+")".repeat(30)])
  assert.throws(()=>sameRationalFunction(input,"1","n"),Error,input);
});
test("new descriptors are opt in and accept only their result labels",()=>{
 const f={key:"sn",label:"Partial sum S_n",type:"expression",variables:["n"],expected:"1-1/(n+1)"};
 assert(checkExact(f,"S_n = n/(n+1)"));assert(checkExact(f,"S(n) = n/(n+1)"));
 assert.throws(()=>checkExact(f,"x=n/(n+1)"));
 assert(checkExact({key:"sn",label:"Partial sum S_n",type:"polynomial",variables:["n"],expected:"n(n+1)/2"},"S_n=n^2/2+n/2"));
 const ratio={key:"q",label:"Fraction",type:"ratio",variables:["n"],expected:["n","n"]};
 assert.equal(checkExact(ratio,"1/1"),false,"original ratio-domain rule stays intact");
});
