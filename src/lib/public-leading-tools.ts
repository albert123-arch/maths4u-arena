import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {combine,unitTerm} from "./public-simplifying-tools";

export type LeadingModel="faCross"|"faPair"|"faGroup"|"faScale"|"faHidden";
const pairs:Limit[]=[["First x coefficient",1,8,1],["First constant",-10,10,1],["Second x coefficient",1,8,1],["Second constant",-10,10,1]];
export function splitTrial([a,b,c,n,positive]:number[]){
  const m=positive?n:-n,ac=a*c,whole=ac%m===0,other=ac/m;
  return {m,ac,whole,other,sum:m+other,ok:whole&&m+other===b};
}
export function nextDivisor([a,,c,n]:number[]){
  for(let i=n+1;i<=60;i++)if((a*c)%i===0)return i;
  return 1;
}
export function product(model:LeadingModel,values:number[]){
  const scale=model==="faScale",k=scale?values[0]:1;
  const [p,f,r,g,t]=scale?values.slice(1):values;
  const [q,s]=model==="faCross"&&t?[g,f]:[f,g];
  const variable=model==="faHidden"?(t?"x²":"x"):"x",end=model==="faHidden"&&!t?"y":"";
  const middle=end?"xy":variable;
  const xp=scale&&t;
  const letters=end?["x²","xy","y²"]:variable==="x²"?["x⁴","x²",""]:xp?["x³","x²","x"]:["x²","x",""];
  const polynomial=combine([k*p*r,k*(p*s+q*r),k*q*s],letters);
  const left=combine([p,q],[variable,end]),right=combine([r,s],[variable,end]);
  const pre=scale&&(k!==1||xp)?unitTerm(k,xp?"x":""):"";
  const plain=combine([p*r,p*s+q*r,q*s],["x²","x",""]);
  const cells=[unitTerm(p*r,variable==="x²"?"x⁴":"x²"),unitTerm(p*s,middle),unitTerm(q*r,middle),unitTerm(q*s,end?"y²":"")];
  return {p,q,r,s,t,variable,end,pre,plain,left,right,cells,polynomial,answer:pre+"("+left+")("+right+")"};
}
export const leadingLabs:Record<LeadingModel,Activity>={
  faCross:{
    title:"Swap the constants",fields:[pairs[0],["Original left constant",-10,10,1],pairs[2],["Original right constant",-10,10,1],["Swap",0,1,1]],
    guide:["Predict the middle coefficient from the two diagonal products.","Swap the constant terms and compare the first and last terms. Try a negative constant.","When does a swap leave the whole expansion unchanged?"],
    result:v=>{const {p,q,r,s,polynomial}=product("faCross",v);return "Middle coefficient "+(p*s+q*r)+" · "+polynomial;}
  },
  faPair:{
    title:"Search for a split",fields:[["Leading a",1,25,1],["Middle b",-60,60,1],["Constant c",-36,36,1],["Trial magnitude",1,60,1],["Positive trial",0,1,1]],
    guide:["The split numbers must multiply to ac. Predict their signs.","Move to another divisor, then change its sign. The sum must match b as well.","Why is knowing only the product insufficient?"],
    result:v=>{const z=splitTrial(v);return !z.whole?"Try an integer divisor of "+z.ac:(z.ok?"Match":"Try again")+" · sum "+z.sum+" · product "+z.ac;}
  },
  faGroup:{
    title:"Rebuild the two brackets",fields:[...pairs,["Reveal grouping",0,2,1]],
    guide:["Predict the common factor of each row from the four cells.","Reveal the two row factors, then the common bracket. Change a sign and follow its effects.","Why do the two off-diagonal cells provide an ac pair?"],
    result:v=>{const z=product("faGroup",v);return z.answer+" = "+z.polynomial;}
  },
  faScale:{
    title:"Divide all three terms",fields:[["Outer number",1,9,1],...pairs,["Include x",0,1,1]],
    guide:["Find a factor shared by all three terms.","Change the outer number and add or remove a factor of x. The inside grid stays fixed.","Why must you put the outer factor back into the final product?"],
    result:v=>{const z=product("faScale",v);return "Restored · "+z.answer;}
  },
  faHidden:{
    title:"Change the variables",fields:[...pairs,["Use x squared",0,1,1]],
    guide:["Identify the two leading terms and the product of the last two terms.","Compare the grid for x and y with one using x² and constants. Watch how the powers change.","What stays the same about the numerical coefficients?"],
    result:v=>{const z=product("faHidden",v);return z.polynomial+" = "+z.answer;}
  }
};
export const isLeadingModel=(m:string):m is LeadingModel=>Object.hasOwn(leadingLabs,m);
