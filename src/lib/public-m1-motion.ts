export const motionValue=(v:number)=>String(Number(v.toFixed(3)));

export type TimeCurve=(seconds:number)=>number;
export type MotionState={
  probe:number;view:number;t:number;end:number;formula:string;title:string;guide:string;caption:string;report:string;hint:string;
  position:number;left:number;right:number;trace:TimeCurve;low:number;high:number;
  second?:TimeCurve;otherPosition?:number;gradient?:number|null;chord?:boolean;
  areas?:{from:number;to:number}[];
};
