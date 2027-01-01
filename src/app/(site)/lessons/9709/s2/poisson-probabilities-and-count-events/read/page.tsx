import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2CountEventsDeck as deck} from "@/lib/public-s2-poisson-probabilities-and-count-events-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Match Poisson events to exact counts and calculate their probabilities. Explore time windows, adjacent terms and probability cards.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
