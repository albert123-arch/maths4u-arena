import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2PoissonTestsDeck as deck} from "@/lib/public-s2-exact-poisson-tests-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Convert a rate into a Poisson null mean. Evaluate exact test tails, complements and actual significance levels for counts.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
