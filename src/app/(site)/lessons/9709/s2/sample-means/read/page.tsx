import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2SamplingMeansDeck as deck} from "@/lib/public-s2-sample-means-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Build an exact sampling distribution, compare the mean with the total, and set a standard error target for independent observations.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
