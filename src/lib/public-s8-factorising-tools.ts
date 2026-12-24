import type {Activity} from "./public-activities";

import {highestFactor} from "./public-equivalent-tools";
import {combine,unitTerm,factor} from "./public-simplifying-tools";

export function factorRow([a,b,c,p,trial]:number[]){
  const values=[a,b,c],divisor=highestFactor(highestFactor(a,Math.abs(b)),Math.abs(c));
  const exact=values.every(n=>n%trial===0),extra=c?0:b?1:2,common=unitTerm(divisor,factor(p+extra));
  const terms=values.map((n,i)=>unitTerm(n,factor(p+2-i)));
  const inside=combine(values.map(n=>n/divisor),values.map((_,i)=>factor(Math.max(0,2-i-extra))));
  const result=extra===2?common:divisor===1&&!p&&!extra?inside:common+"("+inside+")";
  return {values,common,terms,divisor,result,exact,trialTerm:unitTerm(trial,factor(p))};
}
export type CommonTermsModel="s8ThreeTerms";
export const commonTermsLabs:Record<CommonTermsModel,Activity>={
  s8ThreeTerms:{title:"Can it divide all three terms?",
    fields:[["First coefficient",1,60,1],["Second coefficient",-60,60,1],["Last coefficient",-60,60,1],["Include x throughout",0,1,1],["Try a number",1,60,1],["Reveal quotients",0,1,1]],
    guide:["Start with non-zero coefficients. Try a number that divides the first two terms. Test the last term before accepting it.",
      "Reveal all three quotients. A zero coefficient puts no restriction on the numerical factor. A dash marks a non-integer coefficient.",
      "Include x throughout to shift the powers up by one. How does this change the factor outside? Compare the largest numerical factor in both cases."],
    result:v=>{const r=factorRow(v);return (r.exact?"All divide":"Try again")+" · numerical HCF "+r.divisor+" · "+r.result;}}
};
export const isCommonTermsModel=(m:string):m is CommonTermsModel=>Object.hasOwn(commonTermsLabs,m);
