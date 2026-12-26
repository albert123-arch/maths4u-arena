import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {placementCount} from "./public-am-count-order-tools";

export type AmFactorialsModel="amInsertCard"|"amFactorSteps"|"amCancelTail"|"amOrderedSlots"|"amPrefixRows";
const field=(name:string,max:number,min=0):Limit=>[name,min,max,1];
const view=field("View",2);
export const factorial=(n:number)=>placementCount(n,n);
const letters="ABCDEFGHIJKL";
const descending=(n:number,r:number)=>Array.from({length:r},(_,i)=>n-i);
function product(n:number,r:number){
  if(!r)return "1";
  return r<=5?descending(n,r).join("\\times "):n+"\\times "+(n-1)+"\\times\\cdots\\times "+(n-r+1);
}

// Read just one ordering by skipping equal blocks of completions.
export function orderingAt(pool:string,rank:number){
  let rest=pool,row="";
  while(rest.length){
    const block=factorial(rest.length-1),i=Math.floor(rank/block);
    row+=rest[i];
    rest=rest.slice(0,i)+rest.slice(i+1);
    rank%=block;
  }
  return row;
}

export function factorialExperiment(model:AmFactorialsModel,values:number[]){
  const insert=model==="amInsertCard",steps=model==="amFactorSteps",cancel=model==="amCancelTail";
  const slots=model==="amOrderedSlots",prefix=model==="amPrefixRows";
  const [a,b,c]=values,mode=values.at(-1)!;
  const n=cancel&&c?b:a,k=cancel?(c?a:b):0,r=slots||prefix?b:0;
  const valid=r<=n,rest=n-r;
  const small=Math.min(n,k),large=Math.max(n,k),factor=placementCount(large,large-small);
  const numerator=n>=k?factor:1,denominator=n>=k?1:factor;
  const total=valid?placementCount(n,r):0;
  const gap=insert?b%n:0,shift=prefix?c%n:0;
  const pool=letters.slice(0,n),base=pool.slice(0,-1),added=pool.slice(-1);
  const inserted=base.slice(0,gap)+added+base.slice(gap);
  const rotated=pool.slice(shift)+pool.slice(0,shift);
  const front=rotated.slice(0,r),tail=rotated.slice(r);
  const completions=valid?factorial(rest):0;
  const examples=prefix?Array.from({length:Math.min(6,completions)},(_,i)=>front+orderingAt(tail,i)):[];
  const choices=Array.from({length:r},(_,i)=>Math.max(0,n-i));
  const formula="{}^{"+n+"}P_{"+r+"}";
  const reason:string[]=[];
  let title="",report="",answer="";
  if(insert){
    title=n+"!";
    reason.push(n+"!="+n+"\\times "+(n-1)+"!",n+"\\times "+factorial(n-1)+"="+factorial(n));
    answer=String(factorial(n));
    report=n===1?"One gap and one possible row.":n+" gaps per old row. "+answer+" possible rows.";
  }else if(steps){
    title=n+"!";
    if(n>0)reason.push(n+"!="+n+"\\times "+(n-1)+"!",n+"!="+product(n,n));
    else reason.push("1!=1\\times 0!","0!=1");
    answer=String(factorial(n));
    report=n===0?"One empty arrangement. 0! = 1.":n+"! = "+answer+".";
  }else if(cancel){
    title="\\frac{"+n+"!}{"+k+"!}";
    const top=n>small?product(n,n-small)+"\\times ":"",bottom=k>small?product(k,k-small)+"\\times ":"";
    reason.push("\\frac{"+top+small+"!}{"+bottom+small+"!}");
    reason.push(n>=k?product(n,n-k):"\\frac{1}{"+product(k,k-n)+"}");
    answer=denominator===1?String(numerator):"1/"+denominator;
    report="Cancel "+small+"! from both parts. Value = "+answer+".";
  }else{
    title=formula;
    if(!valid){
      reason.push(r+">"+n);
      answer="0";
      report="Too many places. No valid rows. The factorial formula needs r ≤ n.";
    }else{
      reason.push(formula+"=\\frac{"+n+"!}{"+rest+"!}");
      reason.push(prefix?"\\frac{"+factorial(n)+"}{"+completions+"}":product(n,r));
      answer=String(total);
      report=prefix?completions+" completion"+(completions===1?"":"s")+" per start. "+total+(total===1?" distinct start.":" distinct starts."):
        (r===0?"One empty selection.":total+" ordered "+(total===1?"selection.":"selections."))+" "+rest+" unused.";
    }
  }
  return {model,mode,insert,steps,cancel,slots,prefix,n,k,r,valid,rest,small,large,numerator,denominator,
    total,gap,pool,base,added,inserted,front,tail,completions,examples,choices,title,reason,report,answer};
}

export const amFactorialsLabs:Record<AmFactorialsModel,Activity>={
  amInsertCard:{
    title:"Insert one extra card",fields:[field("Final row size",8,1),field("Gap shift",7),view],
    guide:["Keep the order of the old cards fixed. Count every gap, including the ends.",
      "Move the new card along the row. Change the final size from six to seven.",
      "How does removing the new card identify both the old row and the gap?"],
    result:v=>factorialExperiment("amInsertCard",v).report
  },
  amFactorSteps:{
    title:"Walk down to zero factorial",fields:[field("Index n",9),view],
    guide:["Predict the count one step below the highlighted row.",
      "Move down one step at a time. Divide by the old index. Stop at zero.",
      "Why do zero objects and one object each give exactly one arrangement?"],
    result:v=>factorialExperiment("amFactorSteps",v).report
  },
  amCancelTail:{
    title:"Cancel matching factorial factors",fields:[field("First index",12),field("Second index",12),field("Invert",1),view],
    guide:["Locate the largest factorial shared by numerator and denominator.",
      "Cross out the matches. Reverse the fraction and compare the surviving factors.",
      "When is the result a proper fraction? Which neighbouring indices give equal factorials?"],
    result:v=>factorialExperiment("amCancelTail",v).report
  },
  amOrderedSlots:{
    title:"Fill just the requested places",fields:[field("Available n",9,1),field("Places r",9),view],
    guide:["Predict the choices at each place. Check the last factor before multiplying.",
      "Add a place or remove one. Try using all cards and then using no cards.",
      "Why does the last factor equal n − r + 1? What fails when r exceeds n?"],
    result:v=>factorialExperiment("amOrderedSlots",v).report
  },
  amPrefixRows:{
    title:"Count the full rows behind one start",fields:[field("Available n",8,3),field("Places kept r",8),field("Card shift",7),view],
    guide:["Keep the first r positions in view. Predict how many full rows have exactly that start.",
      "Change the start and compare the orders of the unused cards. Hide the endings.",
      "Why divide by the factorial of the unused number? Check the case when no cards are unused."],
    result:v=>factorialExperiment("amPrefixRows",v).report
  }
};
export const isAmFactorialsModel=(key:string):key is AmFactorialsModel=>Object.hasOwn(amFactorialsLabs,key);
