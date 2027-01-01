import {normalCdf,normalQuantile} from "./s1-normal-model";

export type TestTail="upper"|"lower"|"two";
export const tailName=(tail:TestTail)=>tail==="upper"?"Upper tail":tail==="lower"?"Lower tail":"Two tails";
export const decimal=(x:number)=>String(Number(x.toFixed(4)));
export const chanceText=(x:number)=>x>0&&x<.00005?"<0.00005":x<1&&x>.99995?">0.99995":decimal(x);

export function normalTest(tail:TestTail,score:number,alpha:number){
  const two=tail==="two";
  const perTail=alpha/(two?2:1);
  const cut=normalQuantile(1-perTail);
  const p=two?2*normalCdf(-Math.abs(score)):normalCdf(tail==="upper"?-score:score);
  const reject=p<=alpha;
  const decision=reject?"Reject H₀":"Do not reject H₀";
  const critical=tail==="lower"?"z ≤ "+decimal(-cut):two?"|z| ≥ "+decimal(cut):"z ≥ "+decimal(cut);
  return {tail,score,alpha,perTail,cut,p,reject,decision,critical};
}
