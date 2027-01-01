import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2DensityAreaDeck as deck} from "@/lib/public-s2-probability-density-and-total-area-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Explore probability density, non-negative curves and unit area. Recover a normalising constant or endpoint by integration.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
