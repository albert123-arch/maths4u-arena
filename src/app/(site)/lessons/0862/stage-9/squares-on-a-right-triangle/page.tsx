import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {squaresOnRight9Deck} from "@/lib/public-s9-squares-on-a-right-triangle-deck";

export const metadata:Metadata={
  title:squaresOnRight9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Move five pieces into a single square and investigate Pythagoras’ theorem with a right triangle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={squaresOnRight9Deck}/>;
}
