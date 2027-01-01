import type {Metadata} from "next";
import {S2Reader} from "@/components/public-number/s2-reader";
import {s2PoissonTotalsDeck as deck} from "@/lib/public-s2-adding-poisson-counts-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Pool independent Poisson counts, condition on a total and spot repeated observations or shared regions.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <S2Reader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
