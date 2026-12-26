import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {groupCount} from "./public-am-combinations-tools";

export type AmBinomialModel="amPascalBuild"|"amPickFactors"|"amPowerTrack"|"amSignRows"|"amTwoLetters"|"amValueTest";
const field=(label:string,max:number,min=0):Limit=>[label,min,max,1];
const view=field("View",2),power=field("Power n",6,1),index=field("Column r",6);
const weights=[field("First magnitude",3,1),field("Second magnitude",3,1),field("Sign pattern",3)];
export const signLabels=["Both positive","Second negative","First negative","Both negative"];
export const pascalRow=(n:number)=>Array.from({length:n+1},(_,r)=>groupCount(n,r));
export const binomialRow=(n:number,a:number,b:number)=>pascalRow(n).map((v,i)=>v*a**(n-i)*b**i);
const base=(v:number)=>v<0?"("+v+")":String(v);
const term=(v:number,letter:string)=>letter&&Math.abs(v)===1?(v<0?"-":"")+letter:v+letter;
const raised=(name:string,n:number)=>!n?"":n===1?name:name+"^{"+n+"}";
const choose=(n:number,r:number)=>"{}^{"+n+"}C_{"+r+"}";
const sum=(arr:number[])=>arr.reduce((s,v)=>s+v,0);

// Give the pattern of choices at one rank, skipping all paths with the same first letter.
export function factorPattern(n:number,r:number,rank:number){
  let text="";
  for(let left=n;left>0;left--){
    const first=groupCount(left-1,r);
    if(rank<first)text+="a";
    else{rank-=first;text+="b";r--;}
  }
  return text;
}

export function binomialExperiment(model:AmBinomialModel,values:number[]){
  const pascal=model==="amPascalBuild",pick=model==="amPickFactors",track=model==="amPowerTrack";
  const signs=model==="amSignRows",two=model==="amTwoLetters",test=model==="amValueTest";
  const [n,u,v,m,k]=values,mode=values.at(-1)!;
  const a=pascal||pick?1:u*(m>=2?-1:1),b=pascal||pick?1:v*(m%2?-1:1);
  const r=pascal||pick?u:signs?0:test?1:k,valid=r<=n;
  const left=n-r,ways=groupCount(n,r),row=pascalRow(n);
  const coeff=binomialRow(n,a,b);
  const parents=pascal&&valid?[groupCount(n-1,r-1),groupCount(n-1,r)]:[];
  const rank=pick&&valid?v%ways:0;
  const path=pick&&valid?factorPattern(n,r,rank):"";
  const weightsAt=valid?[ways,a**left,b**r]:[];
  const value=valid?coeff[r]:0;
  const variable=valid?two||pick?raised(pick?"a":"x",left)+raised(pick?"b":"y",r):raised("x",r):"";
  const formula=pascal||pick?"(a+b)^{"+n+"}":"("+term(a,two?"x":"")+(b>0?"+":"")+term(b,two?"y":"x")+")^{"+n+"}";
  const x=test?k:0,wrong=test&&values[5]===1;
  const shown=coeff.map((c,i)=>wrong&&i===1?-c:c);
  const contributions=test?shown.map((c,i)=>c*x**i):[];
  const direct=test?(a+b*x)**n:0,expanded=sum(contributions);
  const reason:string[]=[];
  let report="";
  if(!valid){
    reason.push("0\\le r\\le "+n);
    report="A power of "+n+" has columns 0 to "+n+".";
  }else if(pascal){
    reason.push(parents.join("+")+"="+ways,choose(n,r)+"="+ways);
    report="Row "+n+", column "+r+" gives "+ways+".";
  }else if(pick){
    reason.push(choose(n,r)+"="+ways,term(ways,variable));
    report=ways+" "+(ways===1?"pattern":"patterns")+" with "+left+" a choices and "+r+" b choices.";
  }else if(signs){
    reason.push("r=0,1,\\ldots,"+n,"\\text{Sign factor }"+["1","(-1)^r","(-1)^{"+n+"-r}","(-1)^{"+n+"}"][m]);
    report="Coefficients from the constant onwards · "+coeff.join(", ")+".";
  }else if(test){
    reason.push("("+a+(b>0?"+":"")+b+"\\times "+base(x)+")^{"+n+"}="+direct,
      "c_1="+shown[1]);
    report="Direct = "+direct+". Expanded = "+expanded+". "+
      (direct!==expanded?"This test exposes the error.":wrong?"The error is hidden at zero.":"The values agree here.");
  }else{
    reason.push(choose(n,r)+"\\times "+base(a)+"^{"+left+"}\\times "+base(b)+"^{"+r+"}",
      weightsAt.map(base).join("\\times ")+"="+value,term(value,variable));
    report="Column "+r+" gives coefficient "+value+".";
  }
  return {n,r,a,b,m,mode,pascal,pick,track,signs,two,test,valid,left,ways,row,coeff,parents,rank,path,
    weightsAt,value,formula,variable,x,wrong,shown,contributions,direct,expanded,reason,report};
}

export const amBinomialLabs:Record<AmBinomialModel,Activity>={
  amPascalBuild:{
    title:"Build a row of Pascal’s triangle",fields:[field("Power n",8,1),field("Column r",8),view],
    guide:["The top 1 is row zero. Count columns from zero on the left.",
      "Predict the selected number from its two parents. Move to an edge and treat a missing parent as zero.",
      "How does multiplying by one more bracket create exactly this addition rule?"],
    result:v=>binomialExperiment("amPascalBuild",v).report
  },
  amPickFactors:{
    title:"Choose from each bracket",fields:[power,field("Number of b choices",6),field("Pattern shift",19),view],
    guide:["Choose one letter from each factor. Look at the positions marked b.",
      "Cycle through the patterns with the same number of b choices. Compare their products.",
      "Why is the number of patterns a combination even though the brackets have labels?"],
    result:v=>binomialExperiment("amPickFactors",v).report
  },
  amPowerTrack:{
    title:"Build one coefficient at a time",fields:[power,...weights,index,view],
    guide:["Read columns in increasing powers of x. Begin with column zero.",
      "Predict the Pascal number and the two powered factors. Multiply all three to check your coefficient.",
      "Why does squaring a term also square its numerical multiplier?"],
    result:v=>binomialExperiment("amPowerTrack",v).report
  },
  amSignRows:{
    title:"Experiment with the two signs",fields:[power,...weights,view],
    guide:["Predict which coefficients will change sign if you negate the second term.",
      "Change the first sign instead. Test both signs together for an even and an odd power.",
      "Explain the bars above and below zero using the parity of each exponent."],
    result:v=>binomialExperiment("amSignRows",v).report
  },
  amTwoLetters:{
    title:"Balance the powers of x and y",fields:[power,...weights,index,view],
    guide:["In every bracket choose either the x term or the y term.",
      "Move across the expansion. Read the exponents and check their sum each time.",
      "Which factors set the numerical coefficient? Which part fixes the powers of x and y?"],
    result:v=>binomialExperiment("amTwoLetters",v).report
  },
  amValueTest:{
    title:"Test a proposed expansion",fields:[field("Power n",5,1),...weights,field("Test x",2,-2),field("Flip linear sign",1),view],
    guide:["Compare the original bracket with a proposed list of coefficients in ascending powers of x. The symbol c₁ is the coefficient of x.",
      "Reverse the linear sign and try zero, one and a negative input. Watch the two totals.",
      "Why can one mismatch disprove an identity while one match cannot prove it?"],
    result:v=>binomialExperiment("amValueTest",v).report
  }
};
export const isAmBinomialModel=(key:string):key is AmBinomialModel=>Object.hasOwn(amBinomialLabs,key);
