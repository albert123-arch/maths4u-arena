import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {oneFullTurnDeck} from "@/lib/public-s7-one-full-turn-deck";

export const metadata:Metadata={
  title:oneFullTurnDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Turn a ray, gather corners and join matching triangles to prove and use two angle sums.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={oneFullTurnDeck}/>;
}
