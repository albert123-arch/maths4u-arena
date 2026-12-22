import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {earningDeck} from "@/lib/public-earning-money-deck";

export const metadata:Metadata={
  title:earningDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate overtime, commission, annual job offers, take-home pay and fictional progressive tables in an interactive 60-minute lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={earningDeck}/>;
}
