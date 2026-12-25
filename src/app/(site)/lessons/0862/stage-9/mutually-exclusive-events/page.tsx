import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {exclusive9Deck} from "@/lib/public-s9-mutually-exclusive-events-deck";

export const metadata:Metadata={
  title:exclusive9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use marked outcomes, adjustable probability bars and a prime sieve to add disjoint probabilities and reason about rounding.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={exclusive9Deck}/>;
}
