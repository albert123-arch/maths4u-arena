import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2DensityIntervalDeck as deck} from "@/lib/public-s2-density-intervals-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Calculate probabilities by integrating over the supported interval. Compare shaded regions, conditional probabilities and repeated draws.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
