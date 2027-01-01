import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2PoissonProcessDeck as deck} from "@/lib/public-s2-modelling-poisson-events-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Test when a Poisson model is plausible with simulated arrivals, scaled time and area, overlapping windows and repeated observations.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
