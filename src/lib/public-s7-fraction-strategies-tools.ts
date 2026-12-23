import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function factorPath([size,a,b,n,reverse]:number[]){
  const whole=size*a*b,first=reverse?b:a,second=reverse?a:b;
  return {whole,first,second,intermediate:whole/first,answer:size*n};
}
export function splitShare([n,d,left,right,subtract]:number[]){
  const amount=left+(subtract?-right:right);
  return {amount,first:value(n*left,d),second:value(n*right,d),answer:value(n*amount,d)};
}
export function takeRest([size,total,omit]:number[]){
  return {whole:size*total,missing:size*omit,answer:size*(total-omit)};
}
export function copiesOf([n,d,p,q,sub]:number[]){
  const count=p+(sub?-q:q);
  return {count,result:value(n*count,d)};
}
export type FractionStrategiesModel="s7FactorPath"|"s7SplitShare"|"s7TakeRest"|"s7CopiesOf";
export const fractionStrategiesLabs:Record<FractionStrategiesModel,Activity>={
  s7FactorPath:{title:"Divide by two factors",
    fields:[["One share",1,30,1],["Factor A",2,12,1],["Factor B",2,12,1],["Shares needed",1,24,1],["Reverse divisions",0,1,1]],
    guide:["The denominator is a product. Choose an order that makes the first division easy.","Swap the two factors. Check the intermediate result, the value of one share and the final amount.","Why can you swap the two factors in this calculation? Would dividing by the sum of the factors give the same answer?"],
    result:v=>{const p=factorPath(v);return "First result "+p.intermediate+" · one part "+v[0]+" · final "+p.answer;}},
  s7SplitShare:{title:"Partition the amount",
    fields:[["Numerator",1,12,1],["Denominator",2,12,1],["First amount",1,240,1],["Second amount",1,160,1],["Subtract",0,1,1]],
    guide:["Rewrite a number as a convenient sum or difference. Use the same fraction of both parts.","Compare the two products with a single product of the combined amount. Try two multiples of the denominator.","When are the smaller calculations easier? How do you keep the sign of the second term?"],
    result:v=>{const {first,second,answer}=splitShare(v);return first+(v[4]?" − ":" + ")+second+" = "+answer;}},
  s7TakeRest:{title:"Count what is left out",
    fields:[["Size of each part",1,50,1],["Total parts",2,25,1],["Parts omitted",1,24,1],["Mark missing parts",0,1,1]],
    guide:["Compare the selected fraction with one. Which is shorter to count, the parts kept or the parts left out?","Mark the missing parts. Find their value and subtract it from the whole. Change just the size of each part.","Why must the missing parts use the same denominator as the parts kept?"],
    result:v=>{const {whole,missing,answer}=takeRest(v);return v[2]>v[1]?"Too many parts omitted":whole+" − "+missing+" = "+answer;}},
  s7CopiesOf:{title:"Collect identical shares",
    fields:[["Numerator",1,12,1],["Denominator",2,16,1],["First copies",1,24,1],["Second copies",1,24,1],["Subtract",0,1,1]],
    guide:["Find the common fractional unit in both terms. Count the number of copies in each.","Add or subtract the numbers of copies before multiplying by the common fraction. Try one extra copy.","Why must the fraction in each term be the same for this shortcut?"],
    result:v=>{const {count,result}=copiesOf(v);return count+" copies · value "+result;}}
};
export const isFractionStrategiesModel=(m:string):m is FractionStrategiesModel=>Object.hasOwn(fractionStrategiesLabs,m);
