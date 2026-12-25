import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {timeSeries8Deck} from "@/lib/public-s8-time-series-graphs-deck";

export const metadata:Metadata={
  title:timeSeries8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Plot observations in time order, compare rates and seasonal patterns and test predictions against new readings.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={timeSeries8Deck}/>;
}
