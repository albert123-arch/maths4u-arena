import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {realGraphs9Deck} from "@/lib/public-s9-graphs-in-real-life-contexts-deck";

export const metadata:Metadata={
  title:realGraphs9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Read costs, equipment values, water levels and exchange rates. Test a fan programme and compare cooling predictions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={realGraphs9Deck}/>;
}
