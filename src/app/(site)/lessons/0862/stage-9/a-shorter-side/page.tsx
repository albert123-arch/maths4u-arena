import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {shorterSide9Deck} from "@/lib/public-s9-a-shorter-side-deck";

export const metadata:Metadata={
  title:shorterSide9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use Pythagoras’ theorem to find a missing leg, compare tile designs and solve problems with ratios and heights.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={shorterSide9Deck}/>;
}
