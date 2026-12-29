// Count subsets of m distinct positions. Traverse the number selected
// backwards so that a rank cannot be used twice in the same subset.
export function allocationLaw(m:number,n:number){
  if(!Number.isInteger(m)||!Number.isInteger(n)||m<1||m>n||m+n>30)
    throw new RangeError("Use ordered sample sizes with at most thirty ranks in total.");
  const max=m*(m+2*n+1)/2;
  const rows=Array.from({length:m+1},()=>Array<number>(max+1).fill(0));
  rows[0][0]=1;
  for(let rank=1;rank<=m+n;rank++){
    for(let k=Math.min(rank,m);k>=1;k--){
      for(let s=rank;s<=max;s++)rows[k][s]+=rows[k-1][s-rank];
    }
  }
  return rows[m];
}

export function allocationTail(m:number,n:number,R:number,side:"low"|"high"|"both"){
  const counts=allocationLaw(m,n),other=m*(m+n+1)-R;
  if(!counts[R])throw new RangeError("Rank sum is outside the attainable range.");
  const stat=side==="low"?R:side==="high"?other:Math.min(R,other);
  const total=counts.reduce((a,b)=>a+b,0),tails=side==="both"?2:1;
  let cut:number|null=null,area=0,ways=0;
  for(const [k,count] of counts.entries()){
    area+=tails*count;
    if(count&&area<=.05*total)cut=k;
    if(k===stat)ways=Math.min(total,area);
  }
  return {stat,cut,total,ways,reject:cut!==null&&stat<=cut};
}
