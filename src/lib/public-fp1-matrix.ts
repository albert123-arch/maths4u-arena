export type Matrix=number[][];
type GridBlock={label:string;data:Matrix;highlight:number[]};
export type MatrixBoard={
  kind:"matrixBoard";left:GridBlock;right:GridBlock;
  symbol:string;result:GridBlock|null;detail:string;
};

export function block(label:string,data:Matrix,highlight:number[]=[]):GridBlock{
  return {label,data,highlight};
}
export function board(left:GridBlock,symbol:string,right:GridBlock,result:GridBlock|null,detail:string):MatrixBoard{
  return {kind:"matrixBoard",left,right,symbol,result,detail};
}
export const shape=(M:Matrix)=>M.length+" × "+M[0].length;
export const scale=(k:number,M:Matrix)=>M.map(row=>row.map(v=>k*v));
export const identity=(n:number)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j)));
export function combine(A:Matrix,B:Matrix,sign=1){
  if(shape(A)!==shape(B))throw new RangeError("Use matrices of the same order");
  return A.map((row,i)=>row.map((v,j)=>v+sign*B[i][j]));
}
export function multiply(A:Matrix,B:Matrix){
  if(A[0].length!==B.length)throw new RangeError("Check the inner dimensions");
  return A.map(row=>B[0].map((_,j)=>row.reduce((v,a,k)=>v+a*B[k][j],0)));
}
export function power(M:Matrix,exponent:number){
  if(M.length!==M[0].length||!Number.isInteger(exponent)||exponent<0)throw new RangeError("Use a square matrix and a non-negative integer");
  let result=identity(M.length);
  for(let n=0;n<exponent;n++)result=multiply(result,M);
  return result;
}
// The shared board highlights a whole row, a whole column and their paired result.
export function productBoard(A:Matrix,B:Matrix,cell:number,names:[string,string,string]=["A","B","AB"]){
  const w=B[0].length,r=Math.floor(cell/w),c=cell%w,P=multiply(A,B);
  return board(block(names[0],A,A[r].map((_,i)=>r*A[r].length+i)),"×",
    block(names[1],B,B.map((_,i)=>i*w+c)),block(names[2],P,[cell]),
    "Row "+(r+1)+" × column "+(c+1)+" gives "+entry(P[r][c]));
}
export function entry(value:number){
  // These examples have small rational entries. Preserve a negative sign outside the fraction.
  for(let d=1;d<=100;d++){
    const n=Math.round(value*d);
    if(Math.abs(n-value*d)<1e-9)return d===1?String(n):n+"/"+d;
  }
  return "≈"+Number(value.toFixed(3));
}
