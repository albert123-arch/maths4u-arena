import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1AccumulationDeck} from "@/lib/public-p1-accumulation-deck";

export const metadata:Metadata={
  title:p1AccumulationDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Track two integration constants, fit conditions, solve integral targets and distinguish net change from total gain and loss.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1AccumulationDeck}/>;
}
