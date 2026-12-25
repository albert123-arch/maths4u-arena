import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rowOps9Deck} from "@/lib/public-s9-solving-simultaneous-equations-algebraically-deck";

export const metadata:Metadata={
  title:rowOps9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Choose addition or subtraction, eliminate a variable and verify solutions in both equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rowOps9Deck}/>;
}
