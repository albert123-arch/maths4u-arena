import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2CentralLimitDeck as deck} from "@/lib/public-s2-central-limit-theorem-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Investigate how sample means approach a normal shape. Simulate skewed populations, compare means with totals and check approximation limits.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
