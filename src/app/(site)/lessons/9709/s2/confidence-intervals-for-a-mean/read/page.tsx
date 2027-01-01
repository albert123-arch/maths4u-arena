import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2MeanIntervalsDeck as deck} from "@/lib/public-s2-confidence-intervals-for-a-mean-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Choose a critical value, construct confidence intervals for a population mean, simulate coverage and control precision.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
