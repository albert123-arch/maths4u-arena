import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {reverse9Deck} from "@/lib/public-s9-formulae-deck";

export const metadata:Metadata={
  title:reverse9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Reverse equations, choose valid roots and recover lengths from area, surface area and volume using rotatable models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={reverse9Deck}/>;
}
