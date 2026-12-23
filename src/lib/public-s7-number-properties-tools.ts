import type {Activity} from "./public-activities";
import {commonDivisors,firstMeeting} from "./public-factor-tools";

export const pairBoard=[[45,99],[12,30],[16,64],[68,76],[9,25],[85,95],[12,60],[27,81],[48,78]] as const;
export const propertyRules=[
  "The HCF is 6","The LCM is 60","The smaller divides the larger",
  "The difference is a cube","The sum is a square","Both numbers are squares",
  "The sum is at least 100 and divisible by 9","The sum is at least 100 and divisible by 4","Both numbers are multiples of 5"
];
export const propertyLetter=(i:number)=>"ABCDEFGHI"[i];
const square=(v:number)=>Number.isInteger(Math.sqrt(v));
export function pairTests(a:number,b:number){
  const sum=a+b,gap=b-a;
  return [
    commonDivisors(a,b).at(-1)===6,firstMeeting(a,b)===60,b%a===0,
    Math.round(Math.cbrt(gap))**3===gap,square(sum),square(a)&&square(b),
    sum>=100&&sum%9===0,sum>=100&&sum%4===0,a%5===0&&b%5===0
  ];
}
export function boardEvidence(cell:number,rule:number){
  const [a,b]=pairBoard[cell-1],sum=a+b,gap=b-a;
  const why=[
    "HCF "+commonDivisors(a,b).at(-1),"LCM "+firstMeeting(a,b),
    b+" ÷ "+a+" leaves "+b%a,"Difference "+gap,"Sum "+sum,
    [a,b].map(n=>n+(square(n)?" is square":" is not square")).join(", "),
    "Sum "+sum+" · digit sum "+[...String(sum)].reduce((s,x)=>s+Number(x),0),
    "Sum "+sum+" · final digits "+String(sum).slice(-2),
    "Last digits "+a%10+" and "+b%10
  ];
  return propertyLetter(rule-1)+(pairTests(a,b)[rule-1]?" fits":" fails")+" · "+why[rule-1];
}

export const numberPropertiesLabs:Record<"s7BoardPairs",Activity>={
  s7BoardPairs:{title:"Nine pairs, nine labels",fields:[["Cell",1,9,1],["Rule · 1 is A, 9 is I",1,9,1],["Show matching cells",0,1,1]],
    guide:["Copy the numbered grid on paper. Predict which cells fit one rule before revealing the marks.","Select a cell and a rule. Check your reason. Reveal the matching cells for this rule and pencil in the possible letters. Repeat for all nine rules.","Use each letter exactly once. A rule can fit a cell without belonging there in the completed puzzle. Which clue forces your choice?"],
    result:([cell,rule])=>"Cell "+cell+" · "+boardEvidence(cell,rule)}
};
export const isNumberPropertiesModel=(m:string):m is "s7BoardPairs"=>Object.hasOwn(numberPropertiesLabs,m);
