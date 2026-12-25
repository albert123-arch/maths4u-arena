import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {cancel9Deck} from "@/lib/public-s9-simplifying-algebraic-fractions-deck";

export const metadata:Metadata={
  title:cancel9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Reduce algebraic fractions, preserve forbidden values and use area to find missing lengths.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={cancel9Deck}/>;
}
