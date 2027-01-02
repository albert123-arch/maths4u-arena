import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p2TrapeziumRuleDeck as deck} from "@/lib/public-p2-trapezium-rule-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Build the trapezium rule from equal strips, estimate definite integrals and use chords to judge the direction of error in five interactive models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
