import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2ApproximateCountsDeck as deck} from "@/lib/public-s2-approximating-tests-for-counts-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Test binomial and Poisson counts with a continuity correction. Explore where exact and approximate conclusions disagree.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
