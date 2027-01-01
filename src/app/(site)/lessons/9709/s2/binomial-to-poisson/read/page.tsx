import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2RareEventsDeck as deck} from "@/lib/public-s2-binomial-to-poisson-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Check the rare-event conditions, compare exact binomial probabilities with Poisson estimates and turn frequent successes into rare failures.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
