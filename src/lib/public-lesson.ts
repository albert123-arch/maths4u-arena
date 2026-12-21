export const lessonPath="/lessons/0580";
export const course=[
  {name:"Different types of numbers",section:"1.1",path:lessonPath,anchor:"different-types-of-numbers",id:"types",topic:"classify"},
  {name:"Multiples and factors",section:"1.2",path:lessonPath+"/multiples-and-factors",anchor:"show",id:"factors",topic:"factors"},
  {name:"Prime numbers",section:"1.3",path:lessonPath+"/prime-numbers",anchor:"show",id:"primes",topic:"prime-products"}
] as const;

export type NumberModel="tally"|"labels"|"pairs"|"fraction"|"root"|"line"|"digits";
export type FactorModel="track"|"cycles"|"array"|"common"|"cuts"|"kits"|"mystery";
export type PrimeModel="trial"|"sieve"|"twoSquares"|"tree"|"ladder"|"powers"|"overlap"|"divisibility";
export type Model=NumberModel|FactorModel|PrimeModel;
export type Card={
  n:number; title:string; prompt:string; model:Model; seed:number[];
  choices?:string[]; answer:string; hint:string; steps:string[];
  format:"pick"|"value"|"digits"|"words"|"simplest"|"ordered"|"set"|"product";
};
export type Section={title:string;min:number;start:number;picks:number[];aim:string};
export type Deck=typeof course[number] & {
  reader:string; groups:Section[]; fullLesson:readonly Card[]; hour:number[]; allNumbers:number[];
  intro:Card; hook:string; objective:string; success:string; codes:string; homework:string;
  examples:string[][]; notes?:[string,string][];
};
export function assemble(lesson:typeof course[number],groups:Section[],cards:readonly Card[],
  intro:Pick<Card,"model"|"seed">,words:Pick<Deck,"hook"|"objective"|"success"|"codes"|"homework"|"examples"|"notes">):Deck{
  return {...lesson, ...words, groups, fullLesson:cards, allNumbers:cards.map(q=>q.n),
    hour:groups.flatMap(g=>g.picks),intro:{...cards[0],n:0,...intro},
    reader:"/courses/maths4u-0580/topics/igcse-0580-number-"+lesson.topic};
}
export const sectionIndex=(groups:Section[],n:number)=>Math.max(0,groups.filter(g=>g.start<=n).length-1);
