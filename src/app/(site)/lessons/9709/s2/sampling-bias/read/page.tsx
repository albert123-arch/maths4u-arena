import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2SurveyBiasDeck as deck} from "@/lib/public-s2-sampling-bias-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Investigate incomplete lists, unequal chances, non-response and repeating patterns. Test whether a larger sample removes bias.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
