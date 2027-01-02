import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2ErrorTypesDeck as deck} from "@/lib/public-s2-types-of-error-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Distinguish false alarms from missed changes with an interactive decision table, exact count distributions and repeated inspections.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
