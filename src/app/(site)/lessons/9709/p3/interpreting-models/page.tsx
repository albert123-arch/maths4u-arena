import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ModelMeaningDeck} from "@/lib/public-p3-interpreting-models-deck";

export const metadata:Metadata={
  title:p3ModelMeaningDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Interpret limits, threshold times and signed rates. Check endpoints and decide when measurements justify a forecast.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ModelMeaningDeck}/>;
}
