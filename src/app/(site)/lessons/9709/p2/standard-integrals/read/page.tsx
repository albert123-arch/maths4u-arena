import type {Metadata} from "next";
import {StandaloneReader} from "@/components/public-number/s2-reader";
import {p2StandardIntegralsDeck as deck} from "@/lib/public-p2-standard-integrals-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Reverse differentiation for linear arguments. Explore continuous intervals, changing rates and the difference between net change and final value.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <StandaloneReader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
