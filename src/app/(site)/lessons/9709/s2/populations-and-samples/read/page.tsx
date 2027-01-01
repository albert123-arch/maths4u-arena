import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2PopulationsDeck as deck} from "@/lib/public-s2-populations-and-samples-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Use a numbered sampling frame, read random labels, compare selection chances and investigate why sample means vary.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
