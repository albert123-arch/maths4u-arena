import {signedRanks} from "./public-fs-ranks";

// Each new rank either joins the negative set or stays out of it.
// Work backwards so that it cannot join twice in the same sign pattern.
export function rankLaw(n:number){
  if(!Number.isInteger(n)||n<1||n>30)throw new RangeError("Choose 1 to 30 distinct nonzero deviations.");
  const ways=Array<number>(1+n*(n+1)/2).fill(0);
  ways[0]=1;
  for(let rank=1;rank<=n;rank++){
    for(let k=rank*(rank+1)/2;k>=rank;k--)ways[k]+=ways[k-rank];
  }
  return ways;
}

export function signedTest(d:number[],direction:"higher"|"lower"|"two",level=.05){
  if(!(level>0&&level<.5))throw new RangeError("Choose a significance level between 0 and 0.5.");
  const a=signedRanks(d),ways=rankLaw(d.length),patterns=2**d.length;
  const label=direction==="higher"?"Q":direction==="lower"?"P":"T",stat=a[label];
  const tails=direction==="two"?2:1;
  let count=0,cut=-1,favourable=0;
  for(let k=0;k<ways.length;k++){
    count+=ways[k];
    if(tails*count<=level*patterns)cut=k;
    if(k===stat)favourable=Math.min(patterns,tails*count);
  }
  return {...a,label,stat,cut,favourable,patterns,reject:stat<=cut};
}
