import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2ProportionIntervalsDeck as deck} from "@/lib/public-s2-confidence-intervals-for-a-proportion-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Estimate a population proportion, diagnose standard error mistakes, simulate poll coverage and choose a sample size for a target margin.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
