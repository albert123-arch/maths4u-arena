import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {position9Deck} from "@/lib/public-s9-the-nth-term-deck";

export const metadata:Metadata={
  title:position9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Match rule cards to linear sequences, uncover hidden terms and prove rules with positive, negative and fractional differences.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={position9Deck}/>;
}
