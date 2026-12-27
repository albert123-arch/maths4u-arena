import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1SquareDeck} from "@/lib/public-p1-square-deck";

export const metadata:Metadata={
  title:p1SquareDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Complete a non-monic square, locate a vertex, match a graph to its equation and test what a restricted domain does to the range.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1SquareDeck}/>;
}
