import type {Activity} from "./public-activities";
import {binomialRow} from "./public-am-binomial-tools";

export type P1BinomialProductsModel="p1AdjacentTerms"|"p1ProductDiagonal"|"p1StridePairs"|"p1EvenOddSum"|"p1ExpansionDepth";
// (a x^u + b x^v)^m times (c + d x^s)^n. The first two exponents may be negative.
const adjacent=[
  [1,2,0,-3,1,5,1,1,1],[1,1,0,-2,1,4,2,1,1],[1,3,0,1,1,4,1,-2,1],
  [1,2,0,1,1,3,3,-1,1],[1,1,0,-1,1,5,1,1,1],[1,2,0,3,1,5,2,-1,1]
];
const diagonal=[
  [3,1,0,1,1,4,1,-2,1],[2,2,0,1,1,5,1,1,1],[4,1,0,-1,1,4,1,1,1],
  [3,1,0,2,1,3,2,-1,1],[3,2,0,-1,1,2,1,-1,1]
];
const stride=[
  [1,1,0,-2,2,5,1,1,1],[3,1,0,1,2,3,1,-2,1],[2,1,0,-2,2,3,1,1,2],
  [3,1,0,1,2,2,1,-1,3],[1,2,0,1,3,3,1,-2,2]
];
const parity=[[6,1,1],[5,1,2],[4,2,1],[5,3,1],[7,1,1]];
const shifted=[
  [1,1,-1,2,0,6,1,1,1],[1,2,-2,-1,1,5,1,-2,1],[1,3,-1,1,2,4,2,1,1],
  [1,1,-2,-1,-1,5,1,1,1],[1,1,-1,1,0,3,1,-1,2]
];
const raised=(p:number)=>String(p).split("").map(c=>c==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
const term=(a:number,p:number)=>p===0?String(a):(a===1?"":a)+"x"+(p===1?"":raised(p));
const bracket=(n:number,a:number,p:number,b:number,q:number)=>
  "("+term(a,p)+(b<0?" − ":" + ")+term(Math.abs(b),q)+")"+(n===1?"":raised(n));
const row=(n:number,a:number,p:number,b:number,q:number)=>binomialRow(n,a,b)
  .map((w,i)=>({e:p*(n-i)+q*i,w}));
const sum=(values:number[])=>values.reduce((a,b)=>a+b,0);
const signed=(n:number)=>n<0?"("+n+")":String(n);

export function productTrial(model:P1BinomialProductsModel,[target,k,control,view]:number[]){
  const linear=model==="p1AdjacentTerms",pairs=model==="p1ProductDiagonal",sparse=model==="p1StridePairs";
  const mirror=model==="p1EvenOddSum",depth=model==="p1ExpansionDepth";
  const [h,f,g]=parity[k-1]??[];
  const [m,a,u,B,v,n,c,d,s]=mirror?[h,f,0,g,1,h,f,-g,1]:(linear?adjacent:pairs?diagonal:sparse?stride:shifted)[k-1];
  const b=control&&(linear||sparse)?-B:B;
  const left=row(m,a,u,b,v),right=row(n,c,0,d,s);
  const label=bracket(m,a,u,b,v)+(mirror?control?" − ":" + ":"")+bracket(n,c,0,d,s);
  const l=left.find(t=>t.e===target)?.w??0,r=right.find(t=>t.e===target)?.w??0;
  const signedRight=control?-r:r;
  const routes=mirror?[]:left.flatMap(({e:i,w:x})=>right.filter(t=>i+t.e===target)
    .map(({e:j,w:y})=>({i,j,x,y,value:x*y,kept:(!pairs||i<=control)&&(!depth||j<=control)})));
  const need=routes.length?Math.max(...routes.map(z=>depth?z.j:z.i)):null;
  const total=mirror?l+signedRight:sum(routes.map(t=>t.value));
  const partial=mirror?total:sum(routes.filter(t=>t.kept).map(t=>t.value));
  const missing=routes.filter(t=>!t.kept).length;
  const values=mirror?[l,signedRight]:routes.map(t=>t.value);
  const formula=values.length?values.map(signed).join("+")+"="+total:"0";
  const status=mirror?target>n?"Outside both rows":total?"Terms reinforce":"Terms cancel":
    !routes.length?"No matching pair":total===0?"Exact cancellation":"Non-zero coefficient";
  const title=linear?"Combine adjacent coefficients":pairs?"Collect the target diagonal":sparse?"Match the available powers":
    mirror?"Add or subtract opposite signs":"Choose the expansion depth";
  const caption="Target power "+target;
  const hint=linear?"The outside constant leaves the exponent unchanged. The outside x raises it by one.":
    pairs?"Each highlighted cell has the requested sum of powers. A crossed cell contributes to the full answer but is beyond your cut.":
    sparse?"Use the printed exponents on both axes. Adjacent cells may represent different steps in power.":
    mirror?"Changing the sign of x reverses each odd power. Subtracting a row reverses every sign in that row.":
    "For a power of −2 on the left, the power needed on the right is two above the target. Include all matches before collecting.";
  const report=mirror?"Left "+l+". Right "+r+". "+(control?"Difference ":"Sum ")+total+". "+status+".":
    "Pairs "+routes.length+". "+(pairs||depth?"Included "+partial+". Omitted "+missing+". ":"")+
    "Coefficient "+total+". "+status+"."+(depth?" Required right power "+(need??"none")+".":"");
  return {target,k,control,view,linear,pairs,sparse,mirror,depth,m,a,u,b,v,n,c,d,s,left,right,label,l,r,signedRight,
    routes,need,total,partial,missing,values,formula,status,title,caption,hint,report};
}

function lab(title:string,model:P1BinomialProductsModel,lo:number,hi:number,count:number,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[["Target exponent",lo,hi,1],["Case",1,count,1],option,["View",0,2,1]],guide,result:v=>productTrial(model,v).report};
}
const changeSign:Activity["fields"][number]=["Flip second entry on left",0,1,1];
export const p1BinomialProductsLabs:Record<P1BinomialProductsModel,Activity>={
  p1AdjacentTerms:lab("Compare neighbouring coefficients","p1AdjacentTerms",0,7,adjacent.length,changeSign,[
    "Choose a target and read the two powers needed on the right.","Reverse the sign of the x term on the left.","Compare cancellation with a target beyond the product."
  ]),
  p1ProductDiagonal:lab("Collect products by power","p1ProductDiagonal",0,8,diagonal.length,["Left power limit",0,4,1],[
    "Read the powers down the left and across the top.","Choose a low limit and inspect the omitted products.","Increase the limit until every match is included."
  ]),
  p1StridePairs:lab("Inspect gaps in the powers","p1StridePairs",0,12,stride.length,changeSign,[
    "Find the jumps in both lists of powers.","Choose a target that no pair reaches.","Change the second sign on the left and check which pairs remain."
  ]),
  p1EvenOddSum:lab("Separate even and odd powers","p1EvenOddSum",0,7,parity.length,["Subtract second row",0,1,1],[
    "Read the two signed rows.","Switch between their sum and difference.","Compare consecutive powers and predict which terms survive."
  ]),
  p1ExpansionDepth:lab("Plan the expansion before collecting","p1ExpansionDepth",-2,6,shifted.length,["Right power limit",0,6,1],[
    "Use a non-zero x throughout.","Subtract each left exponent from the target.","Raise the limit on the right until all the required powers are available."
  ])
};
export const isP1BinomialProductsModel=(key:string):key is P1BinomialProductsModel=>Object.hasOwn(p1BinomialProductsLabs,key);
