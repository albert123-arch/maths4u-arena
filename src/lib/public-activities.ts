import {roundingLabs} from "./public-rounding-tools";
import {lettersLabs} from "./public-letters-tools";
import {substitutionLabs} from "./public-substitution-tools";
import {orderLabs} from "./public-order-tools";
import {directedLabs} from "./public-directed-tools";
import type {Limit} from "./public-number-tools";

export type Activity={
  title:string;
  fields:Limit[];
  guide:[string,string,string];
  result:(values:number[])=>string;
};
export const activities={
  ...directedLabs,
  ...orderLabs,
  ...substitutionLabs,
  ...lettersLabs,
  ...roundingLabs,
} satisfies Record<string,Activity>;
export type ActivityModel=keyof typeof activities;
export const isActivity=(model:string):model is ActivityModel=>Object.hasOwn(activities,model);
export type ActivityProps<T extends ActivityModel=ActivityModel>={
  model:T;values:number[];change:(index:number,value:number)=>void;
};
