import type {Metadata} from "next";
import {StandaloneReader} from "@/components/public-number/s2-reader";
import {p2ElementaryDerivativesDeck as deck} from "@/lib/public-p2-elementary-derivatives-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Compare a tangent with a chord, explore inner rates and check derivatives of exponential, logarithmic and trigonometric functions in radians.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <StandaloneReader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
