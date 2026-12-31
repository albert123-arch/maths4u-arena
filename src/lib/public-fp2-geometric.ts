import {product,type Complex} from "./public-p3-complex";

// Beginning with zero keeps the kth endpoint aligned with a sum of k terms.
export function partialSums(first:Complex,ratio:Complex,count:number){
  const trail:Complex[]=[[0,0]];
  let term=first;
  for(let k=0;k<count;k++){
    const [a,b]=trail[k];
    trail.push([a+term[0],b+term[1]]);
    term=product(term,ratio);
  }
  return trail;
}
