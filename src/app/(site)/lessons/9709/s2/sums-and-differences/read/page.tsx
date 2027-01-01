import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2IndependentCopiesDeck as deck} from "@/lib/public-s2-sums-and-differences-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"See when variances add, compare a repeated value with independent observations and remove shared terms before calculating spread.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
