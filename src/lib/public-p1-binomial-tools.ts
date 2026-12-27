import type {Activity} from "./public-activities";
import {binomialRow,factorPattern,pascalRow} from "./public-am-binomial-tools";
import {groupCount} from "./public-am-combinations-tools";
import {factorial} from "./public-am-factorials-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type P1BinomialModel="p1ChoiceRow"|"p1SignedBinomial"|"p1DegreeSteps"|"p1CompoundExpansion"|"p1ValueAudit";
// n, first weight, second weight, power of the first variable, power of the second.
const signed=[[4,2,-1],[3,3,2],[5,1,-2],[3,-2,1],[4,2,-3],[5,2,1]];
const inputs=[[4,1,2,0,2],[3,3,-1,0,3],[4,2,-3,1,1],[3,1,2,2,3],[5,1,-.5,0,1],[4,.5,3,0,1]];
// Expand (a + b(x + cx²))^n in two stages.
const nested=[[4,1,1,1],[3,1,2,-1],[3,2,-1,1],[5,1,1,-1],[4,2,1,1]];
// An intentional error in one coefficient can be toggled independently of the test value.
const tests=[[4,2,-1,1,1,32],[4,1,2,1,2,12],[3,3,-1,1,0,3],[5,1,-1,1,5,0],[3,2,1,1,2,12],[3,1,-2,2,3,0]];
export const binomialText=(v:number)=>ratioLabel(v,1);
const glyph=(n:number)=>String(n).split("").map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
const power=(s:string,p:number)=>p===0?"":p===1?s:s+glyph(p);
const term=(n:number,s:string)=>!s?binomialText(n):n===1?s:n===-1?"−"+s:(Number.isInteger(n)?binomialText(n):"("+binomialText(n)+")")+s;
export function binomialTrial(model:P1BinomialModel,[step,k,control,view]:number[]){
  const choose=model==="p1ChoiceRow",sign=model==="p1SignedBinomial",degree=model==="p1DegreeSteps";
  const sub=model==="p1CompoundExpansion",audit=model==="p1ValueAudit";
  const [n,a,weight,p=0,q=1]=choose?[k,1,1]:sign?signed[k-1]:degree?inputs[k-1]:sub?nested[k-1].slice(0,3):tests[k-1].slice(0,3);
  const b=sign&&control?-weight:weight;
  const c=sub?nested[k-1][3]:0;
  const stride=audit?tests[k-1][3]:q;
  const triangle=choose?Array.from({length:n+1},(_,i)=>pascalRow(i)):[];
  const row=binomialRow(n,a,b),counts=pascalRow(n);
  const words=degree&&p>0;
  const bracket=choose?"(a + b)":sub?"("+a+(b>0?" + ":" − ")+(Math.abs(b)===1?"":Math.abs(b))+"(x "+(c>0?"+":"−")+" x²))":
    "("+term(a,power("x",p))+(b<0?" − ":" + ")+term(Math.abs(b),power(words?"y":"x",stride))+")";
  const label=bracket+glyph(n);
  const r=step,possible=r>=0&&r<=n,ways=possible?counts[r]:0;
  const pattern=choose&&possible?factorPattern(n,r,control?ways-1:0):"";
  const terms=row.map((coefficient,i)=>{
    const x=words?p*(n-i):stride*i,y=words?q*i:0;
    return {i,x,y,coefficient,text:term(coefficient,power("x",x)+power("y",y))};
  });
  const selected=possible?terms[r]:null;
  const contributions=sub?row.map((v,i)=>{
    const j=step-i;
    const amount=j>=0&&j<=i?v*groupCount(i,j)*c**j:0;
    return {i,j,amount,kept:control===0||i<=2};
  }):[];
  const total=contributions.reduce((s,x)=>s+x.amount,0);
  const used=contributions.reduce((s,x)=>s+(x.kept?x.amount:0),0);
  const shown=audit?row.map((v,i)=>control&&i===tests[k-1][4]?tests[k-1][5]:v):row;
  const x=step/2;
  const direct=audit?(a+b*x**stride)**n:0;
  const poly=audit?shown.reduce((s,v,i)=>s+v*x**(stride*i),0):0;
  const title=choose?"Count the choices":sign?"Carry the signs through":degree?"Track both powers":
    sub?"Collect contributions":"Test an expansion";
  const caption=audit?"x = "+binomialText(x)+" · "+(control?"proposed row":"correct row"):
    sub?"Degree "+step+" · "+(control?"outer r up to 2":"all outer terms"):
    "r = "+step+" · "+(possible?"term "+(step+1):"outside the row");
  const hint=choose?"Each letter comes from a different bracket. Choosing which r brackets supply b determines one product.":
    sign?"The sign of each weight depends on its own exponent. The binomial number counts the choices.":
    degree?"The factor index counts choices. Multiply by the power already inside each chosen expression.":
    sub?"Choosing r copies of x + cx² gives a lowest degree r. Each choice of cx² in that block raises the degree by one.":
    "Compare direct substitution with the proposed coefficients. One disagreeing input disproves the identity. Agreement at a single point cannot prove it.";
  const formula=choose&&possible?"\\binom{"+n+"}{"+r+"}=\\frac{"+factorial(n)+"}{"+factorial(r)+"\\times "+factorial(n-r)+"}="+ways:
    sub?"(x+cx^2)^r=x^r(1+cx)^r":
    audit?"P(x)=\\sum_{r=0}^{"+n+"}c_r x^{"+(stride===1?"":"2")+"r}":
    "T_{r+1}=\\binom{n}{r}A^{n-r}B^r,\\quad 0\\le r\\le n";
  const report=sub?"Degree "+step+". Contributions "+contributions.map(x=>x.amount).join(", ")+". Used "+used+". Exact "+total+".":
    audit?"At x = "+binomialText(x)+" the bracket gives "+binomialText(direct)+". Row gives "+binomialText(poly)+". Difference "+binomialText(poly-direct)+".":
    !possible?"No term. Choose r from 0 to "+n+".":
    choose?"Ways "+ways+". Selection "+pattern+". Powers "+(n-r)+" and "+r+".":
    "Ways "+ways+". Coefficient "+binomialText(row[r])+". Term "+selected!.text+".";
  return {triangle,step,k,control,view,choose,sign,degree,sub,audit,n,a,b,c,p,q,stride,row,counts,words,label,r,possible,ways,
    pattern,terms,selected,contributions,total,used,shown,direct,poly,title,caption,hint,formula,report};
}
function lab(title:string,model:P1BinomialModel,field:Activity["fields"][number],cases:number,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[field,[model==="p1ChoiceRow"?"Power n":"Case",1,cases,1],option,["View",0,2,1]],guide,result:v=>binomialTrial(model,v).report};
}
export const p1BinomialLabs:Record<P1BinomialModel,Activity>={
  p1ChoiceRow:lab("Build a binomial row","p1ChoiceRow",["Choices of b",0,8,1],8,["Last selection",0,1,1],[
    "Set the number of brackets.","Select how many brackets supply b.","Compare different selections with the same two powers."
  ]),
  p1SignedBinomial:lab("Inspect a signed expansion","p1SignedBinomial",["Index r",0,5,1],signed.length,["Reverse second sign",0,1,1],[
    "Move through the coefficients in order.","Predict the sign from both powers.","Reverse the second sign and check which entries change."
  ]),
  p1DegreeSteps:lab("Follow powers of x and y","p1DegreeSteps",["Index r",0,5,1],inputs.length,["Show powers",0,1,1],[
    "Read each power inside the bracket.","Move the index to the next term.","Show how many copies of each variable appear."
  ]),
  p1CompoundExpansion:lab("Substitute and collect","p1CompoundExpansion",["Target degree",0,8,1],nested.length,["Stop at outer index 2",0,1,1],[
    "Choose a target degree.","Track which outer terms can reach that degree.","Cut off the outer row and compare with the full result."
  ]),
  p1ValueAudit:lab("Check a proposed row","p1ValueAudit",["Test x in halves",-4,4,1],tests.length,["Proposed row",0,1,1],[
    "Test at zero, then at one and minus one.","Compare the two computed values.","Switch to the exact row to isolate a wrong coefficient."
  ])
};
export const isP1BinomialModel=(key:string):key is P1BinomialModel=>Object.hasOwn(p1BinomialLabs,key);
