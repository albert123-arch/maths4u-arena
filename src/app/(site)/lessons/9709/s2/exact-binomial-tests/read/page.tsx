import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2BinomialTestsDeck as deck} from "@/lib/public-s2-exact-binomial-tests-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Perform exact binomial tests for a single observed count. Compare point masses with inclusive tails and choose valid rejection regions.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
