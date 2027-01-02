import type {Metadata} from "next";
import {StandaloneReader} from "@/components/public-number/s2-reader";
import {p2ParametricDeck as deck} from "@/lib/public-p2-parametric-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Trace a point through time, compare coordinate rates and find tangents and normals at each visit to a crossing.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <StandaloneReader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
