import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {highestFactor} from "./public-equivalent-tools";
import {combine} from "./public-simplifying-tools";
import type {RationalExpressionsModel} from "./public-rational-expressions-tools";

const {groups,cards,examples,section,ask}=lessonCards<RationalExpressionsModel>();
const cancel="af-factorise-and-restrict",times="af-multiply-and-divide",numbers="af-numerical-denominators",letters="af-algebraic-denominators",solve="equations-fractional";
const line=(a:number,b:number)=>combine([a,b],["x",""]).replaceAll("−","-");
const block=(b:number)=>"("+line(1,b)+")";
const math=(s:string)=>"~"+s+"~";
const frac=(top:string,bottom:string)=>bottom==="1"?top:"\\frac{"+top+"}{"+bottom+"}";
const fmt=(key:string)=>{
  const [n,d="1"]=key.split("/");
  const unwrap=(s:string)=>/^\([^()]+\)$/.test(s)?s.slice(1,-1):s;
  return math(frac(unwrap(n),unwrap(d)));
};
function reduce(title:string,formula:string,m:RationalExpressionsModel,v:number[],key:string,hint:string,step:string,domain:string){
  ask(title,"Simplify "+math(formula)+". Keep the original restrictions in your working.",
    m,v,key,hint,step,"The reduced result is "+fmt(key)+". "+domain,"reduced");
}
const power=(base:string,n:number)=>n===0?"":n===1?base:base+"^"+n;
const mono=(a:number,x:number,y:number)=>(Math.abs(a)===1&&(x||y)?a<0?"-":"":String(a))+power("x",x)+power("y",y);
function powers(title:string,a:number,b:number,p:number,q:number,r:number,s:number,key:string){
  const common=highestFactor(Math.abs(a),b),i=Math.min(p,q),j=Math.min(r,s);
  const domain=q&&s?"Both x and y must be non-zero.":q?"Keep x ≠ 0.":s?"Keep y ≠ 0.":"The original denominator is a non-zero number.";
  const cancelled=[[i,"x"],[j,"y"]].filter(([n])=>n).map(([n,v])=>n+(n===1?" copy of ":" copies of ")+v);
  reduce(title,frac(mono(a,p,r),mono(b,q,s)),"arPower",[a,b,p,q,r,s],key,
    "Reduce the coefficients. Compare the powers of each letter separately.",
    "Divide top and bottom by "+math(mono(common,i,j))+". "+(cancelled.length?"This removes "+cancelled.join(" and ")+".":"There is no common letter factor."),domain);
}

section("Factors and forbidden values",cancel,4,[1,4],"Identify a factor of the whole numerator and denominator. Record values that make the original denominator zero.",
  ["A hole remains","For "+math(frac("8x","12x"))+" the common factor is 4x. The result is 2/3 when x ≠ 0. At zero the original expression has no value."]);
ask("What can cancel?","In (15x + 20)/(10x) which expression divides every term in both numerator and denominator? Choose the greatest common factor.",
  "arPull",[15,20,10,0],"5","Check the term 20 as well as both x terms.","All three coefficients are divisible by 5. The term 20 has no x factor.","Remove 5 to leave (3x + 4)/(2x), with x ≠ 0.",["5x","10","5","x"]);
powers("Reduce the coefficients",21,35,1,0,0,0,"3x/5");
powers("Leave a letter below",18,30,0,1,1,0,"3y/(5x)");
powers("Cancel repeated factors",12,18,3,1,1,2,"2x^2/(3y)");
powers("A cancelled variable",-14,21,1,1,0,0,"-2/3");

section("Powers of one variable",cancel,3,[6],"Use common factors before subtracting indices. A negative difference leaves a power in the denominator.",
  ["Leave two copies below","In "+math(frac("10x^2","15x^4"))+", divide both parts by 5x². The answer is "+fmt("2/(3x^2)")+" with x ≠ 0."]);
powers("One copy remains",24,36,2,1,0,0,"2x/3");
powers("A denominator power",15,25,1,3,0,0,"3/(5x^2)");
powers("Equal exponents",28,42,4,4,0,0,"2/3");
powers("An integer coefficient",36,9,5,2,0,0,"4x^3");
powers("Retain a minus sign",-18,24,3,2,0,0,"-3x/4");
powers("The entire top cancels",14,42,2,5,0,0,"1/(3x^3)");
powers("Leave a square above",45,30,4,2,0,0,"3x^2/2");
powers("A sixth power",32,48,6,1,0,0,"2x^5/3");
powers("Negative reciprocal",-27,9,2,4,0,0,"-3/(x^2)");
powers("A hidden one",35,35,1,6,0,0,"1/(x^5)");

section("Two variables",cancel,3,[21],"Cancel x and y independently and retain all restrictions, even after a letter disappears.",
  ["Work by letter","In "+math(frac("16x^2y","24xy^3"))+" divide by 8xy. This leaves "+fmt("2x/(3y^2)")+". Keep x and y non-zero."]);
powers("Opposite sides",20,30,3,2,1,2,"2x/(3y)");
powers("Keep two letters above",42,28,4,2,3,1,"3x^2y^2/2");
powers("Keep two letters below",18,45,1,3,2,3,"2/(5x^2y)");
powers("No x remains",27,36,2,2,5,1,"3y^4/4");
powers("No y remains",36,54,1,3,3,3,"2/(3x^2)");
powers("Two separate differences",-30,42,2,4,5,2,"-5y^3/(7x^2)");
powers("A whole coefficient",48,12,2,1,4,3,"4xy");
powers("Opposite cubes",22,33,1,4,4,1,"2y^3/(3x^3)");
powers("Only the number changes",25,40,0,2,2,0,"5y^2/(8x^2)");
powers("Every letter cancels",16,40,3,3,2,2,"2/5");

function repeated(title:string,a:number,b:number,h:number,i:number,j:number,key:string){
  const u=block(h),f=highestFactor(a,b),k=Math.min(i,j);
  reduce(title,frac(a+power(u,i),b+power(u,j)),"arBlock",[a,b,h,i,j],key,
    "Treat the bracket as one factor. Which power divides both parts?",
    "First record x ≠ "+(-h)+". Divide top and bottom by "+math((f===1?"":f)+power(u,k))+".",
    "Do not restore x = "+(-h)+", even if the denominator becomes constant.");
}
section("A bracket is one factor",cancel,3,[34],"Cancel complete brackets. Test the value that would make a cancelled bracket zero.",
  ["Use a temporary letter","Let u = x − 1 in "+math(frac("9(x-1)^3","6(x-1)^2"))+". Reduce 9u³/(6u²) to 3u/2 and restore u to get "+fmt("3(x-1)/2")+" with x ≠ 1."]);
repeated("A single bracket left",8,12,3,2,1,"2(x+3)/3");
repeated("One bracket below",10,25,-2,1,2,"2/(5(x-2))");
repeated("All brackets disappear",18,24,4,3,3,"3/4");
repeated("A square stays below",14,21,-5,1,3,"2/(3(x-5)^2)");
repeated("A square stays above",15,10,2,4,2,"3(x+2)^2/2");
repeated("Only a denominator",9,27,-3,2,3,"1/(3(x-3))");
repeated("Remove every denominator factor",24,6,1,3,2,"4(x+1)");
repeated("An uncancelled cube",16,20,-1,4,1,"4(x-1)^3/5");
repeated("A reversed index gap",12,8,6,1,4,"3/(2(x+6)^3)");
repeated("A ratio of equal powers",21,15,-4,2,2,"7/5");
ask("The missing value","A pupil claims 6(x − 4)² divided by 3(x − 4) is 2(x − 4) for every x. Which single value must be excluded?",
  "arBlock",[6,3,-4,2,1],4,"Look at the original denominator.","The denominator 3(x − 4) vanishes when x = 4.","The reduced rule allows a substitution there, but the original fraction is undefined. Exclude 4.");

const quadratic=(p:number,q:number)=>combine([1,p+q,p*q],["x^2","x",""]).replaceAll("−","-");
const barred=(...offsets:number[])=>"Exclude "+[...new Set(offsets.map(n=>-n))].sort((a,b)=>a-b).join(" and ")+".";
function remove(title:string,h:number,j:number,k:number,probe:number){
  const f=block(h),u=block(j),v=block(k);
  reduce(title,frac(quadratic(h,j),quadratic(h,k)),"arCancel",[h,j,k,probe],u+"/"+v,
    "Factorise each quadratic. Find a bracket that divides the whole numerator and the whole denominator.",
    "Write "+math(frac(f+u,f+v))+". Cancel "+math(f)+" only where it is non-zero.",barred(h,k));
}
section("Factor before cancelling",cancel,5,[37,41],"Extract a common letter or use a difference of squares. Identify the original denominator factors first.",
  ["Two excluded values","For "+math(frac("x^2-25","x^2-3x-10"))+" use "+math(frac("(x-5)(x+5)","(x-5)(x+2)"))+". The result is "+fmt("(x+5)/(x+2)")+". Both 5 and −2 stay excluded."]);
remove("A common x",0,4,7,0);
remove("No constant in either part",0,-3,6,2);
remove("A negative remaining shift",0,2,-5,5);
remove("Both linear terms negative",0,-8,-3,0);
remove("Difference of squares above",3,-3,5,-3);
remove("Difference of squares below",-4,1,4,4);
remove("A positive factor survives",-6,6,-1,2);
remove("A missing middle term",2,7,-2,-2);

section("Two quadratics",cancel,4,[49],"Look for the shared bracket in two different factorisations. Distinguish a removable hole from a surviving zero of the denominator.",
  ["What survives?","The expression "+math(frac("(x+1)(x+4)","(x+1)(x-2)"))+" has two excluded values. At −1 the reduced rule would have a value. At 2 it would still divide by zero."]);
remove("All coefficients positive",2,5,7,-2);
remove("Opposite signs above",-3,4,-1,3);
remove("Opposite signs below",4,3,-2,2);
remove("A repeated numerator factor",5,5,-2,-5);
remove("A repeated denominator factor",-2,7,-2,2);
remove("Two negative constants",-5,3,2,-2);
remove("A single zero after division",6,0,-3,0);

section("Restrictions change the answer",solve,4,[56],"Cancel whole factors, then check whether solving the resulting equation produces an excluded input.",
  ["A false solution","The equation "+math(frac("x^2-1","x-1")+"=2")+" becomes x + 1 = 2 for x ≠ 1. Its only candidate is 1, so the original equation has no solution."]);
function single(title:string,h:number,k:number,x:number){
  reduce(title,frac(quadratic(h,k),line(1,h)),"arSingle",[h,k,x,0],line(1,k),
    "Look for the denominator as one complete factor above the line.",
    "The numerator is "+math(block(h)+block(k))+". The common factor is "+math(block(h))+".",barred(h));
}
single("A bracket cancels completely",3,8,-3);
single("A negative constant survives",2,-7,4);
single("Starting from a square",-4,-4,4);
single("Opposite shifts",7,-7,0);
ask("Solve after cancelling","Solve "+math(frac("x^2+x-12","x-3")+"=9")+". Give the permitted value of x.",
  "arSingle",[-3,4,5,9],5,"Start by excluding 3.","For x ≠ 3 the numerator (x − 3)(x + 4) reduces the left side to x + 4.",
  "Solving x + 4 = 9 gives x = 5. It is allowed, and (25 + 5 − 12)/2 = 9.");
ask("A candidate disappears","Which conclusion follows from "+math(frac("x^2-2x-15","x+3")+"=-8")+"?",
  "arSingle",[3,-5,-3,-8],"No solution","Check for a forbidden input before multiplying by x + 3.","Factor the numerator as (x + 3)(x − 5). For x ≠ −3 the equation reduces to x − 5 = −8.",
  "The only candidate is −3. The original denominator is zero there, so there is no solution.",["x = 3","x = −3","x = 5","No solution"]);
ask("Remember both exclusions","A display reduces "+math(frac("x^2-6x+8","x^2+x-6"))+" to "+fmt("(x-4)/(x+3)")+". Which two inputs must be blocked on the original display? Enter either order.",
  "arCancel",[-2,-4,3,2],[-3,2],"Factor the denominator as it was first written.","The original denominator is (x + 3)(x − 2).",
  "Both −3 and 2 must be blocked. Cancelling x − 2 does not restore the input 2.");

type Monomial=[number,number,number];
function multiply(title:string,u:Monomial,v:Monomial,w:Monomial,z:Monomial,divide:boolean,key:string){
  const f=frac(mono(...u),mono(...v)),g=frac(mono(...w),mono(...z));
  const [a,i,j]=divide?z:w,[b,k,l]=divide?w:z;
  const top=mono(u[0]*a,u[1]+i,u[2]+j),bottom=mono(v[0]*b,v[1]+k,v[2]+l);
  const forbidden=[v,z,...divide?[w]:[]];
  const exclude=forbidden.some(t=>t[1])?(forbidden.some(t=>t[2])?"Keep both x and y non-zero.":"Keep x non-zero."):forbidden.some(t=>t[2])?"Keep y non-zero.":"There are no variable restrictions.";
  reduce(title,f+(divide?"\\div ":"\\times ")+g,"arPower",[u[0]*a,v[0]*b,u[1]+i,v[1]+k,u[2]+j,v[2]+l],key,
    divide?"Check the divisor is non-zero, then invert only the second fraction.":"Combine factors above and below the line. You may cancel in either order.",
    (divide?"Multiply by "+math(frac(mono(...z),mono(...w)))+". ":"")+"Before reducing, the product is "+math(frac(top,bottom))+".",exclude);
}
function join(title:string,a:number,b:number,c:number,d:number,divide:boolean,key:string){
  const one=frac(line(1,a),line(1,b)),two=frac(line(1,c),line(1,d));
  const top=block(a)+block(divide?d:c),bottom=block(b)+block(divide?c:d);
  reduce(title,one+(divide?"\\div ":"\\times ")+two,"arJoin",[a,b,c,d,Number(divide),0],key,
    divide?"Keep both original denominators non-zero. Also exclude any input that makes the divisor zero.":"Test which bracket occurs on opposite sides of the fraction bar.",
    (divide?"Multiply by the reciprocal. ":"")+"Group the factors as "+math(frac(top,bottom))+". Cancel equal factors above and below.",
    divide?barred(b,d,c):barred(b,d));
}

section("Multiply and divide",times,4,[59,61],"Multiply numerators and denominators. For division, invert only the second fraction and check it was non-zero.",
  ["Keep the first fraction","Divide "+math(frac("x","5"))+" by "+math(frac("2x","3"))+" by multiplying "+math(frac("x","5"))+" by "+math(frac("3","2x"))+". This gives 3/10 with x ≠ 0."]);
multiply("Two letters in a product",[2,1,0],[3,0,1],[9,0,1],[4,2,0],false,"3/(2x)");
multiply("Keep the sign of the product",[-3,2,0],[4,0,1],[8,0,2],[9,1,0],false,"-2xy/3");
multiply("Exchange numerator and denominator",[5,2,0],[3,0,1],[10,1,0],[9,0,2],true,"3xy/2");
join("Division by a bracketed ratio",2,-3,2,5,true,"(x+5)/(x-3)");

section("Reduce across a product",times,4,[70],"Factor both numerators and denominators before cancelling. Record every excluded input.",
  ["Two denominators","In "+math(frac("x+2","x-1")+"\\times "+frac("x-1","x+7"))+", the factor x − 1 cancels. Keep both x ≠ 1 and x ≠ −7."]);
multiply("A single x",[3,1,0],[5,0,0],[10,0,0],[9,0,0],false,"2x/3");
multiply("The coefficient cancels",[4,2,0],[7,0,0],[7,0,0],[4,1,0],false,"x");
multiply("Move a copy below",[2,1,0],[3,0,1],[5,0,1],[8,2,0],false,"5/(12x)");
multiply("An extra y",[6,1,1],[5,0,0],[5,0,1],[8,1,0],false,"3y^2/4");
multiply("Different powers of x",[7,3,0],[4,0,1],[6,0,2],[7,1,0],false,"3x^2y/2");
multiply("One of each letter below",[3,0,1],[8,2,0],[4,1,0],[9,0,2],false,"1/(6xy)");
join("Middle factors meet",4,2,2,7,false,"(x+4)/(x+7)");
join("Cross the outer pair",-3,6,1,-3,false,"(x+1)/(x+6)");
join("Both brackets disappear",-2,4,4,-2,false,"1");
join("A common x in the middle",5,0,0,-3,false,"(x+5)/(x-3)");
join("Opposite shifts stay distinct",1,-1,-1,6,false,"(x+1)/(x+6)");
join("A double restriction",-7,3,3,-5,false,"(x-7)/(x-5)");

section("Do not divide by zero",times,4,[80,83],"Identify a zero of the divisor as well as every excluded denominator value. Distinguish a forbidden input from a zero answer.",
  ["Three checks","For "+math(frac("x+1","x+2")+"\\div "+frac("x+1","x-4"))+", the denominators exclude −2 and 4. At −1 the divisor is zero. All three values stay excluded after simplification."]);
multiply("Reciprocal of a monomial",[3,2,0],[4,0,0],[9,1,0],[8,0,0],true,"2x/3");
multiply("A letter in each divisor term",[4,0,1],[3,1,0],[2,0,2],[9,1,0],true,"6/y");
multiply("Restore a power of x",[5,1,0],[6,0,1],[10,0,0],[3,2,0],true,"x^3/(4y)");
multiply("A negative quotient",[-6,2,0],[5,0,1],[3,1,0],[10,0,2],true,"-4xy");
join("Equal numerators",3,1,3,-4,true,"(x-4)/(x+1)");
join("Equal denominators",-5,2,4,2,true,"(x-5)/(x+4)");
join("Divide a ratio by itself",6,-1,6,-1,true,"1");
join("A zero divisor at the origin",0,-7,0,3,true,"(x+3)/(x-7)");
ask("The third exclusion","For "+math(frac("x-1","x+4")+"\\div "+frac("x-1","x+6"))+", the two denominators exclude −4 and −6. What further input is forbidden?",
  "arJoin",[-1,4,-1,6,1,1],1,"Test when the second fraction is zero.","The numerator x − 1 vanishes at x = 1. The divisor there is 0/7.",
  "Division by zero is undefined. The extra exclusion is x = 1 even though the factor cancels.");

const symbol=(add:boolean)=>add?"+":"-";
type SumData=[number,number,number,number,number,number];
function numeric(title:string,v:SumData,add:boolean,key:string){
  const [a,b,d,c,e,f]=v,n=d*f/highestFactor(d,f),op=symbol(add);
  const left=line(a,b),right=line(c,e);
  const combineTop=(n/d)+"("+left+")"+op+(n/f)+"("+right+")";
  const top=line(a*n/d+(add?1:-1)*c*n/f,b*n/d+(add?1:-1)*e*n/f);
  reduce(title,frac(left,String(d))+op+frac(right,String(f)),"arNumber",[...v,Number(add)],key,
    "Choose the lowest common denominator and keep each numerator in brackets.",
    "Use denominator "+n+". The new numerator is "+math(combineTop+"="+top)+".","Both original denominators are non-zero constants.");
}
function like(title:string,v:[number,number,number,number,number],add:boolean,key:string){
  const [a,b,c,d,h]=v,op=symbol(add),l=line(a,b),r=line(c,d),bottom=line(1,h),s=add?1:-1;
  reduce(title,frac(l,bottom)+op+frac(r,bottom),"arTwin",[...v,Number(add)],key,
    "Keep one copy of the common denominator. Work only on the numerator first.",
    "The numerator becomes "+math("("+l+")"+op+"("+r+")="+line(a+s*c,b+s*d))+". Check whether it contains the denominator as a factor.",barred(h));
}
function unlike(title:string,v:SumData,add:boolean,top:string){
  const [a,b,h,c,d,k]=v,op=symbol(add),l=line(a,b),r=line(c,d),den=block(h)+block(k);
  const key=(/[+-]/.test(top.slice(1))?"("+top+")":top)+"/("+den+")";
  reduce(title,frac(l,line(1,h))+op+frac(r,line(1,k)),"arSum",[...v,Number(add)],key,
    "Use both different linear factors below the line. Multiply each numerator by the factor it lacks.",
    "Use denominator "+math(den)+". Expand "+math("("+l+")"+block(k))+" "+(add?"plus ":"minus ")+math("("+r+")"+block(h))+" to obtain "+math(top)+" above the line.",barred(h,k));
}

section("Choose a common denominator",numbers,3,[85],"Make like denominators before adding. Subtract an entire numerator, including its sign.",
  ["Two different numbers","In "+math(frac("x+1","2")+"-"+frac("x-1","3"))+" use 6. The numerator is 3(x + 1) − 2(x − 1) = x + 5."]);
numeric("A common sixth",[2,0,3,1,0,6],true,"5x/6");
numeric("Distribute the subtraction",[1,3,4,2,-1,6],false,"(11-x)/12");
unlike("Use both brackets",[0,5,2,0,2,-3],true,"7x-11");
like("A final cancellation",[3,4,1,-6,5],false,"2");

section("Numerical denominators",numbers,3,[94],"Scale each numerator by the missing numerical factor. Reduce again if every coefficient shares a divisor.",
  ["Check a common factor","For "+math(frac("x+2","6")+"+"+frac("x-1","3"))+" the numerator over 6 is x + 2 + 2x − 2 = 3x. Reduce the answer to x/2."]);
numeric("Thirds with fifths",[1,0,3,2,0,5],true,"11x/15");
numeric("A negative coefficient",[1,0,4,3,0,5],false,"-7x/20");
numeric("Match the twelfths",[1,1,3,1,-1,4],true,"(7x+1)/12");
numeric("Remove both constants",[1,2,5,1,-4,10],true,"3x/10");
numeric("A constant remains",[2,3,6,1,-1,3],false,"5/6");
numeric("Use 24 rather than 48",[3,-1,8,1,2,6],true,"(13x+5)/24");
numeric("A minus before the whole term",[2,1,5,1,-3,2],false,"(17-x)/10");
numeric("An integer after reduction",[3,1,4,1,-1,4],true,"x");
numeric("Keep the negative constant",[1,-2,3,1,1,6],false,"(x-5)/6");
numeric("Remove the common two",[1,2,6,1,0,6],true,"(x+1)/3");

section("Equal algebraic denominators",letters,3,[102],"Combine the numerators above one unchanged bracket. Retain the excluded input if that bracket cancels.",
  ["A shared bracket","In "+math(frac("3x","x-2")+"-"+frac("x+4","x-2"))+" the top becomes 2x − 4. Cancelling gives 2 with x ≠ 2."]);
like("One shared factor",[2,3,1,1,2],true,"(3x+4)/(x+2)");
like("Subtract over the same x",[3,7,1,5,0],false,"(2x+2)/x");
like("Opposite linear terms",[1,4,-1,2,-5],true,"6/(x-5)");
like("Subtract a negative constant",[4,-2,1,-8,3],false,"(3x+6)/(x+3)");
like("A constant with a hole",[2,1,1,-7,-2],true,"3");
like("A leading minus sign",[1,-3,3,5,4],false,"-2");

section("Different linear factors",letters,3,[108],"For two different monic linear denominators use their product and check each sign.",
  ["A difference of reciprocals","In "+math(frac("1","x-2")+"-"+frac("1","x+2"))+", the numerator over (x − 2)(x + 2) is (x + 2) − (x − 2) = 4. Exclude 2 and −2."]);
unlike("Two reciprocals",[0,1,1,0,1,3],true,"2x+4");
unlike("A difference of fractions",[0,3,2,0,1,-1],false,"2x-5");
unlike("A factor of x",[0,2,0,0,3,-4],true,"5x-8");
unlike("The x terms disappear",[0,2,-5,0,2,1],false,"12");
unlike("Denominators with opposite shifts",[0,4,3,0,1,-3],true,"5x-9");
unlike("Subtract the larger numerator",[0,1,-1,0,4,2],false,"-3x+6");

section("Keep both products intact",letters,4,[115],"Expand only after writing both products above the line. Check for cancellation and forbidden values.",
  ["Prevent a sign error","In "+math(frac("x","x+1")+"-"+frac("2","x-2"))+" the numerator becomes x(x − 2) − 2(x + 1) = x² − 4x − 2. Neither original denominator divides that polynomial."]);
unlike("A quadratic appears",[1,0,2,0,1,3],true,"x^2+4x+2");
unlike("Subtract twice a bracket",[1,1,-3,0,2,4],false,"x^2+3x+10");
unlike("An x below the second fraction",[1,-1,3,0,4,0],true,"x^2+3x+12");
unlike("First numerator is constant",[0,5,1,1,0,-2],false,"-x^2+4x-10");
unlike("A difference of quadratics",[1,2,-1,1,-3,2],false,"8x+1");
unlike("Two positive numerators",[1,1,2,1,2,1],true,"2x^2+6x+5");
unlike("Keep a negative square",[1,-2,3,2,1,-1],false,"-x^2-10x-1");
unlike("A missing linear term",[1,1,-1,1,-1,1],true,"2x^2+2");
unlike("A larger leading term",[2,0,1,1,0,-2],true,"3x^2-3x");
unlike("Check the constant carefully",[2,1,-1,1,-2,3],false,"x^2+10x+1");
unlike("Opposite first terms",[-1,2,1,1,3,-2],true,"8x-1");
unlike("Two signed factors",[1,-1,-3,1,1,3],false,"4x");
unlike("Challenge · compare two rules",[2,-1,2,3,2,-1],false,"-x^2-11x-3");

section("Independent check",cancel,6,[123,124,125],"Keep original restrictions, invert a divisor correctly and subtract fractions.");
remove("Exit · a cancelled bracket",-1,4,-5,1);
join("Exit · divide first",4,-2,4,1,true,"(x+1)/(x-2)");
unlike("Exit · combine the fractions",[0,3,1,0,2,-2],false,"x-8");

export const rationalExpressionsDeck=assemble(course[81],groups,cards,{model:"arPull",seed:[15,20,10,0]},{
  hook:"Two expressions give the same result at every allowed input. Why might one still have a hole that the other does not?",
  objective:"Simplify, multiply, divide, add and subtract algebraic fractions. Identify excluded values and check candidate solutions.",
  success:"I cancel factors only, keep original restrictions and use brackets around a whole numerator.",
  codes:"Extended · E2.3.1–2 · E2.5.3",
  homework:"Construct a fraction that reduces to (x + 1)/(x − 2) but is also undefined at x = 4. Then divide it by (x − 5)/(x + 3). List all forbidden inputs before cancelling, and check at x = 0.",
  examples,notes:[
    ["Domain","An original denominator must be non-zero. When dividing, the divisor must also have a non-zero numerator."],
    ["Common mistake","A factor multiplies an entire expression. In (x + 3)/x the x upstairs is only one term of a sum, so it cannot cancel."],
    ["Products","Invert only the divisor. Multiply the numerators and denominators, cancelling common factors along the way."],
    ["Sums","Find a common denominator first. Scale both parts of each fraction. Use brackets to subtract every term of the second numerator."],
    ["Check","The answer box checks the reduced expression. Record the exclusions on the board and compare them with the worked solution."]
  ]
});
