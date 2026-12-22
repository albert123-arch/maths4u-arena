import type {Card,Model,Section} from "./public-lesson";

// Keep each lesson's question numbers and worked examples scoped to its own route.
export function lessonCards<T extends Model>(){
  const groups:Section[]=[],cards:Card[]=[],examples:string[][]=[];
  function section(title:string,reading:Section["reading"],min:number,picks:number[],aim:string,example?:[string,string]){
    groups.push({title,reading,min,picks,aim,start:cards.length+1});
    if(example)examples.push(example);
  }
  function ask(title:string,prompt:string,model:T,seed:number[],answer:number|string|(number|string)[],
    hint:string,first:string,last:string,options?:string[]|"ordered"|"bearing"|"precision"|"product"|"expression"|"factorised"|"collected"|"simplest"|"reduced"){
    const choices=Array.isArray(options)?options:undefined;
    cards.push({n:cards.length+1,title,prompt,model,seed,answer:String(answer),hint,steps:[first,last],choices,
      format:choices?"pick":typeof options==="string"?options:Array.isArray(answer)?"set":"value"});
  }
  return {groups,cards,examples,section,ask};
}
