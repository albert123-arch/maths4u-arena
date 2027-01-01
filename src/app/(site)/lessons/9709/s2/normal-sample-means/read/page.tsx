import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2NormalMeansDeck as deck} from "@/lib/public-s2-normal-sample-means-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Simulate 600 means from a normal population. Use exact sampling laws for probabilities, inverse problems and sample size design.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
