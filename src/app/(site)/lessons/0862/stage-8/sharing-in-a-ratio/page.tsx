import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {shareRatios8Deck} from "@/lib/public-s8-sharing-in-a-ratio-deck";

export const metadata:Metadata={
  title:shareRatios8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Share totals, identify differences and compare rules. Trace a perimeter and test whether each share must be whole.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={shareRatios8Deck}/>;
}
