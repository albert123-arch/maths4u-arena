import type {Activity} from "./public-activities";
import {listFrom,reachable,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InductionPrincipleModel="fp1ProofStart"|"fp1ProofSquare"|"fp1ProofEven"|"fp1ProofTrial"|"fp1ProofParity";
export function principleTrial(model:FP1InductionPrincipleModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1ProofStart"||model==="fp1ProofParity"){
    const dual=model==="fp1ProofParity",stride=dual?2:1,seeds=dual?(j?[1,2]:[1]):[j?3:0],first=dual?1:0;
    const hit=(n:number)=>reachable(n,seeds,stride);
    return {title:dual?"Which indices follow?":"Where does the proof start?",formula:dual?"P_k\\Rightarrow P_{k+2}":"P_k\\Rightarrow P_{k+1}",
      caption:"Target n = "+i,
      guide:"The arrows represent a proved implication for every index shown and beyond. Solid circles follow from the marked starting cases. A dashed circle means the proof has not reached that index.",
      hint:dual?"A step of two preserves parity. One odd and one even starting case are needed here.":"Moving forward preserves the lower bound. A proof starting at three cannot establish a claim at two just by going forward.",
      bridge:dual?"1,3,5,\\ldots\\quad 2,4,6,\\ldots":"n=n_0+m,\\quad m=0,1,2,\\ldots",
      report:"Index "+i+(hit(i)?" follows.":" is not established.")+" Bases = "+seeds.join(", ")+". Step = "+stride+".",
      panel:{kind:"steps",from:first,to:first+8,stride,seeds,focus:i},
      table:valuesTable("Indices reached by the proof",["Index","Base","Reached"],
        listFrom(first,first+8).map(n=>[String(n),seeds.includes(n)?"Yes":"No",hit(n)?"Yes":"No"]))};
  }
  if(model==="fp1ProofSquare"){
    const extra=2*i+1-j,total=i*i+extra;
    return {title:"Add the next odd number",formula:"1+3+\\cdots+(2k-1)=k^2",
      caption:"k = "+i+" · target = "+(i+1)**2,
      guide:"Assume the first k odd numbers fill a k by k square. Add a strip along each of two sides. Count the corner exactly once.",
      bridge:"k^2+(2k+1)=(k+1)^2",
      hint:"The next odd number is two more than the old last term. The two strips add k tiles each and the corner supplies one more.",
      report:"Added = "+extra+". Total = "+total+". "+(j?"One tile short.":"Square complete."),
      panel:{kind:"square",side:i,corner:!j},
      table:valuesTable("Tile count",["Part","Placed","Needed"],[["Old square",String(i*i),String(i*i)],["New tiles",String(extra),String(2*i+1)],["Total",String(total),String((i+1)**2)]])};
  }
  if(model==="fp1ProofEven"){
    const s=i*(i+1),term=2*(i+1-j),total=s+term,goal=(i+1)*(i+2);
    return {title:"Add the next even number",formula:"2+4+\\cdots+2k=k(k+1)",
      caption:"k = "+i+" · next index = "+(i+1),
      guide:"Assume the sum at k. Compare adding the next even number with repeating the last number already included. A numerical match tests one step.",
      bridge:"k(k+1)+2(k+1)=(k+1)(k+2)",
      hint:"The next term is twice the new index. Factoring out k + 1 gives exactly the proposed expression at the next index.",
      report:"Added = "+term+". Total = "+total+". Target = "+goal+".",
      panel:{kind:"compare",left:["Updated sum",String(total),s+" + "+term],right:["Required",String(goal),(i+1)+" × "+(i+2)],match:!j,verdict:j?"Short by two":"The two values match"},
      table:valuesTable("Substitute after the algebra",["Index","Sum used","Target"],[[String(i),String(s),String(s)],[String(i+1),String(total),String(goal)]])};
  }
  const indices=listFrom(0,8),actual=[2];
  for(let k=1;k<=8;k++)actual.push(actual[k-1]+(k<=4?3:4));
  const claim=indices.map(n=>2+3*n+j*Math.max(0,n-4));
  return {title:"When the first pattern fails",formula:j?"a_n=2+3n+\\max(0,n-4)":"a_n=2+3n",
    caption:"n = "+i+" · actual "+actual[i]+" · claim "+claim[i],
    guide:"Begin with two at index zero. Add three on each step up to index four, then add four per step. Compare the circles with the squares.",
    bridge:"a_5=a_4+4=18",
    hint:"After the first four steps each further step adds one more than the old rule predicts. The corrected expression must still be proved for both parts of the rule.",
    report:"Index "+i+". Difference = "+(actual[i]-claim[i])+". "+(j?"All displayed cases agree.":"First failure at n = 5."),
    panel:{kind:"plot",actual,claim,first:0,focus:i},
    table:valuesTable("Trial cases",["Index","Actual","Claim"],indices.map(k=>[String(k),String(actual[k]),String(claim[k])]))};
}
function lab(key:FP1InductionPrincipleModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>principleTrial(key,v).report};
}
export const fp1InductionPrincipleLabs:Record<FP1InductionPrincipleModel,Activity>={
  fp1ProofStart:lab("fp1ProofStart","Test the first justified case",[["target",0,8,1],["Start at index three",0,1,1],["View",0,2,1]],[
    "Locate the proved starting case.","Follow a one-step implication.","Ask if a forward implication reaches earlier cases."
  ]),
  fp1ProofSquare:lab("fp1ProofSquare","Build the next square",[["side length",1,8,1],["Leave the corner empty",0,1,1],["View",0,2,1]],[
    "Start with a square of side k.","Count the added tiles.","Check whether the step fills the next square."
  ]),
  fp1ProofEven:lab("fp1ProofEven","Test the added term",[["index",1,8,1],["Repeat the old last term",0,1,1],["View",0,2,1]],[
    "Identify the next even integer.","Apply the hypothesis at k.","Compare with the expression required at k + 1."
  ]),
  fp1ProofTrial:lab("fp1ProofTrial","Challenge a conjecture",[["index",0,8,1],["Correct for the change after four",0,1,1],["View",0,2,1]],[
    "Inspect the first few values.","Find a counterexample to the first formula.","Test the amended expression against the rule."
  ]),
  fp1ProofParity:lab("fp1ProofParity","Move two indices at a time",[["target",1,9,1],["Prove a second starting case",0,1,1],["View",0,2,1]],[
    "Trace the consequences of the first base.","Look for indices outside that sequence.","Supply another base and inspect both progressions."
  ])
};
export const isFP1InductionPrincipleModel=(key:string):key is FP1InductionPrincipleModel=>Object.hasOwn(fp1InductionPrincipleLabs,key);
