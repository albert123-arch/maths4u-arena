import type {Metadata} from "next";
import {StandaloneReader} from "@/components/public-number/s2-reader";
import {p2TrapeziumRuleDeck as deck} from "@/lib/public-p2-trapezium-rule-deck";

export const metadata:Metadata={
  title:deck.name+" · Notes · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Build the trapezium rule from equal strips, estimate definite integrals and use chords to judge the direction of error in five interactive models.",
  robots:{index:false,follow:true}
};

export default async function Read({searchParams}:{searchParams:Promise<{view?:string}>}){
  return <StandaloneReader deck={deck} revision={(await searchParams).view==="revision"}/>;
}
