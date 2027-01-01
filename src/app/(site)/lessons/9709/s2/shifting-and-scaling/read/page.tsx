import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2ShiftScaleDeck as deck} from "@/lib/public-s2-shifting-and-scaling-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Explore how a change of scale alters expectation, variance and standard deviation. Reverse a calibration and design a new score.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
