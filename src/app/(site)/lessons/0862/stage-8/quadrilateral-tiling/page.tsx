import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {tileProject8Deck} from "@/lib/public-s8-quadrilateral-tiling-deck";

export const metadata:Metadata={
  title:tileProject8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Construct a tessellation from a single convex tile, exchange endpoints with a half-turn and justify the repeating pattern.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={tileProject8Deck}/>;
}
