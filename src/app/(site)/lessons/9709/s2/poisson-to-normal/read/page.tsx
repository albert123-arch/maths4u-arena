import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2CountCorrectionDeck as deck} from "@/lib/public-s2-poisson-to-normal-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Fit a normal curve to Poisson bars, set continuity corrections for tails and intervals and compare possible alert thresholds.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
