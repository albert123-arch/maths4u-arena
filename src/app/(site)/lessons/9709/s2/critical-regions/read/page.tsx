import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2RegionsDeck as deck} from "@/lib/public-s2-critical-regions-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Find inclusive critical boundaries, compare nominal and actual levels and write a decision about a fault rate.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
