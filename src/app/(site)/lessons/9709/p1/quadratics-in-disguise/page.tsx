import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1DisguisedDeck} from "@/lib/public-p1-disguised-deck";

export const metadata:Metadata={
  title:p1DisguisedDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Spot an expression that acts like one variable. Solve the quadratic, test each possible output and recover every valid input, including angles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1DisguisedDeck}/>;
}
