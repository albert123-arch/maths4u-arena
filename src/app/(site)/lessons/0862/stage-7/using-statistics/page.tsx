import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {usingStatisticsDeck} from "@/lib/public-s7-using-statistics-deck";

export const metadata:Metadata={
  title:usingStatisticsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Choose a useful average, move one reading, summarise a frequency table and compare predictions with trial and match records.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={usingStatisticsDeck}/>;
}
