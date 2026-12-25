import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {lineProject8Deck} from "@/lib/public-s8-straight-line-mix-up-deck";

export const metadata:Metadata={
  title:lineProject8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Recover nine linear equations, sort graphs by gradient and intercept, test intersections and design new cards.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={lineProject8Deck}/>;
}
