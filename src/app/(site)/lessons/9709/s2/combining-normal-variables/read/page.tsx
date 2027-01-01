import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2NormalMixDeck as deck} from "@/lib/public-s2-combining-normal-variables-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Construct a normal model for a combined score, compare independent readings and recover limits from tail probabilities.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
