import { factorPairs, isPrimeLeaf, splitFactor } from "./number-types-model";
import type { Face } from "./measurement-geometry";
import type { NumberTopic } from "./number-lesson-index";

export const positions = [
  {name:"√25", value:5, groups:"Natural, integer, rational", why:"Five squared is 25. The marker is exactly on 5."},
  {name:"√26", value:Math.sqrt(26), groups:"Irrational", why:"26 is between consecutive squares 25 and 36. The marker is just beyond 5."},
  {name:"−2", value:-2, groups:"Integer, rational", why:"Moving two steps left from zero gives an integer. Write it over 1."},
  {name:"0", value:0, groups:"Integer, rational", why:"Zero is neither positive nor negative. It is 0 divided by 1."},
  {name:"¾", value:0.75, groups:"Rational", why:"Three quarters lies between 0 and 1. It is a ratio of integers."},
  {name:"−1.5", value:-1.5, groups:"Rational", why:"Negative three halves lies halfway between −2 and −1."},
];

export function pack(total:number, width:number) {
  const full=Math.floor(total/width), left=total%width;
  return { full,left,rows:full+Number(left>0) };
}

export function starts(total:number) {
  return factorPairs(total).filter(([a])=>a>1);
}

export type Branch={ value:number; depth:number; x:number; prime:boolean; children:Branch[] };
export function tree(total:number,first:number,levels:number) {
  const leaves:number[]=[];
  function branch(value:number,depth:number):Branch {
    const prime=isPrimeLeaf(value);
    const by=depth===0 ? first : starts(value)[0]?.[0];
    const pair=by && depth<levels ? splitFactor(value,by) : null;
    const children:Branch[]=pair ? pair.map(n=>branch(n,depth+1)) : [];
    const x=children.length ? (children[0].x+children[1].x)/2 : leaves.push(value)-0.5;
    return {value,x,depth,prime,children};
  }
  const root=branch(total,0);
  return {root, leaves:leaves.sort((a,b)=>a-b), complete:leaves.every(n=>isPrimeLeaf(n))};
}

export function primePowers(factors:number[]) {
  return Array.from(new Set(factors),p=>{
    const count=factors.filter(n=>n===p).length;
    return count===1 ? String(p) : p+"^{"+count+"}";
  }).join("\\times ");
}

// Build the six gridded outer faces of a stack. Each square is one exposed unit face.
export function stackFaces(edge:number,height:number) {
  const faces:Face[]=[];
  for (const side of [-1,1]) {
    const d=edge*side/2, h=height*side/2;
    for (let i=0;i<edge;i++) {
      const x=i-edge/2;
      for (let j=0;j<edge;j++) {
        const z=j-edge/2;
        faces.push({tone:0,corners:[[x,h,z],[x+1,h,z],[x+1,h,z+1],[x,h,z+1]]});
      }
      for (let j=0;j<height;j++) {
        const y=j-height/2, tone=j===height-1 ? 1 : 2;
        faces.push({tone,corners:[[x,y,d],[x+1,y,d],[x+1,y+1,d],[x,y+1,d]]});
        faces.push({tone:tone+2,corners:[[d,y,x],[d,y,x+1],[d,y+1,x+1],[d,y+1,x]]});
      }
    }
  }
  return faces;
}

export const initialModel = {
  classify:{a:0,b:0}, factors:{a:35,b:5}, "prime-products":{a:84,b:2},
  "hcf-lcm":{a:6,b:8}, "powers-and-reciprocals":{a:2,b:2},
} satisfies Record<NumberTopic,{a:number;b:number}>;
