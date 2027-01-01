import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2InfiniteIntervalDeck as deck} from "@/lib/public-s2-densities-on-an-infinite-interval-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Integrate a probability density on a half-line. Explore tails, percentiles, waiting times and the conditions for finite moments.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
