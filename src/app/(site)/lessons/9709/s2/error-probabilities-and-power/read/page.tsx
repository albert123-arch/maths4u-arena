import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2ErrorProbabilitiesDeck as deck} from "@/lib/public-s2-error-probabilities-and-power-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Calculate Type I and Type II probabilities for normal means, binomial trials and Poisson counts. Explore detection as an optional extension.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
