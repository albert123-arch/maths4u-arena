import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2AreaQuantilesDeck as deck} from "@/lib/public-s2-percentiles-by-area-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Locate the median, quartiles and other percentiles by direct area. Move a cut, invert a tail and refine a numerical bracket.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
