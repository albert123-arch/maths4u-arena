export type ProofRow=[string,string,string];
export type Matrix2=[number,number,number,number];
export type ProofPanel=
  |import("./public-fp2-arc").ArcPlot
  |import("./public-fp2-ode").OdePanel
  |import("./public-fp2-argand").ArgandPlot
  |import("./public-fp2-rectangles").RectanglePlot
  |import("./public-fp2-integral-plot").IntegralPlot
  |import("./public-fp1-matrix-plane").PlaneMap
  |import("./public-fp2-hyperbolic").InversePair
  |import("./public-fp2-tangents").TangentPlot
  |import("./public-fp1-matrix").MatrixBoard
  |import("./public-fp1-polar").PolarSketch
  |import("./public-fp1-rational").RationalSketch
  |{kind:"rootMap";roots:number[];images:(number|null)[];labels:string[];order:number[]}
  |{kind:"steps";from:number;to:number;stride:1|2;seeds:number[];focus:number}
  |{kind:"square";side:number;corner:boolean}
  |{kind:"ratios";roots:number[];values:string[][];diagonal:boolean}
  |{kind:"selection";roots:number[];chosen:number[];value:number;total:number}
  |{kind:"polynomial";coefficients:number[];real:number[]}
  |{kind:"coefficients";rows:number[][];totals:number[]}
  |{kind:"cancel";terms:string[];shift:number;cross:boolean}
  |{kind:"range";first:number;cut:number;values:number[]}
  |{kind:"groups";rows:number[][];omitLast:boolean}
  |{kind:"bars";values:number[];labels:string[];mark:number;summary:string}
  |{kind:"cubeSquare";size:number;previous:boolean}
  |{kind:"cycle";labels:string[];phase:number;factor:number;turns:number}
  |{kind:"matrices";left:Matrix2;right:Matrix2;product:Matrix2;cell:number}
  |{kind:"bounds";first:number;focus:number;lower:number;upper:number;values:number[]}
  |{kind:"residues";first:number;focus:number;divisor:number;values:number[]}
  |{kind:"compare";left:[string,string,string];right:[string,string,string];match:boolean;verdict:string}
  |{kind:"plot";actual:number[];claim:number[];first:number;focus:number};

export type ProofTrial={
  title:string;formula:string;caption:string;guide:string;hint:string;
  bridge:string;report:string;panel:ProofPanel;
  table:{caption:string;head:[string,string,string];rows:ProofRow[]};
};
export function reachable(n:number,seeds:number[],stride:number){
  return seeds.some(a=>n>=a&&(n-a)%stride===0);
}
export function listFrom(first:number,last:number){
  return Array.from({length:last-first+1},(_,k)=>first+k);
}
export const valuesTable=(caption:string,head:ProofRow,rows:ProofRow[])=>({caption,head,rows});
