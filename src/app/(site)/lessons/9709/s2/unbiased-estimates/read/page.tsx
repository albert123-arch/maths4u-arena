import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2UnbiasedDeck as deck} from "@/lib/public-s2-unbiased-estimates-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Compare raw and summarised data, decode observations and investigate why the unbiased estimate of variance uses n minus one.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
