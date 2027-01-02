import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2MeanTestDeck as deck} from "@/lib/public-s2-testing-a-population-mean-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Test a population mean with known variance or a large sample. Move decision boundaries and compare standard errors and tail areas.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
