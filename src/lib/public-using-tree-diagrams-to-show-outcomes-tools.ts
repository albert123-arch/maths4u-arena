import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export type TreeOutcomesModel="boTree"|"boOrder";
export function redBlue([red,blue,rounds,choice]:number[]){
  const total=red+blue,den=total**rounds;
  const leaves=Array.from({length:2**rounds},(_,i)=>{
    const word=i.toString(2).padStart(rounds,"0").replaceAll("0","R").replaceAll("1","B");
    const count=[...word].reduce((amount,letter)=>amount*(letter==="R"?red:blue),1);
    return {word,count,probability:value(count,den)};
  });
  return {total,den,leaves,selected:leaves[(choice-1)%leaves.length]};
}
export function choices([m,n,choice]:number[]){
  const paths=Array.from({length:m*n},(_,i)=>"ABC"[Math.floor(i/n)]+(1+i%n));
  return {paths,active:paths[(choice-1)%paths.length]};
}
export const treeOutcomesLabs:Record<TreeOutcomesModel,Activity>={
  boTree:{title:"Build a replacement tree",fields:[["Red",1,12,1],["Blue",1,12,1],["Draws",1,3,1],["Path number",1,8,1],["Show probabilities",0,1,1]],
    guide:["Draw a red and a blue branch from every unfinished point.","Choose a path below the diagram. Return each counter and mix before drawing again. Path numbers wrap after the last outcome.","Which of the path counts stay fixed when the red and blue numbers change?"],
    result:v=>{const {leaves,selected}=redBlue(v);return leaves.length+" paths · P("+selected.word+") = "+selected.probability;}},
  boOrder:{title:"Tree or ordered grid?",fields:[["Letters",1,3,1],["Numbers",1,3,1],["Choice",1,9,1],["Show grid",0,1,1]],
    guide:["Choose a letter, then a number. Predict the number of leaves.","Trace the same outcome on a tree and a grid. The choice number wraps back to the first after the last path.","Why does every first branch need a complete set of second branches?"],
    result:v=>{const {paths,active}=choices(v);return paths.length+" outcomes · selected "+active;}}
};
export const isTreeOutcomesModel=(m:string):m is TreeOutcomesModel=>Object.hasOwn(treeOutcomesLabs,m);
