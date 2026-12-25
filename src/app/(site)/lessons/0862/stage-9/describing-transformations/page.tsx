import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {describeMoves9Deck} from "@/lib/public-s9-describing-transformations-deck";

export const metadata:Metadata={
  title:describeMoves9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Recover precise instructions from matching vertices and test each step of two transformations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={describeMoves9Deck}/>;
}
