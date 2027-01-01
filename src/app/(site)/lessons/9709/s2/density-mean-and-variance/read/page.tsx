import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2DensityMomentsDeck as deck} from "@/lib/public-s2-density-mean-and-variance-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Use integrals to locate the mean of a density, calculate second moments and variance, and test how signed and squared distances behave.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
