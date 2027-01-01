import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2HypothesesDeck as deck} from "@/lib/public-s2-hypotheses-and-significance-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Match claims to parameters, choose tail directions, then interpret significance levels and evidence in context.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
