import type {Metadata} from "next";
import {StandaloneReader} from "@/components/public-number/s2-reader";
import {p2TrigonometricIntegralsDeck as deck} from "@/lib/public-p2-trigonometric-integrals-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Explore squared waves, products and tangent identities. Find the curve from its gradient and compare net change with geometric area.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <StandaloneReader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
