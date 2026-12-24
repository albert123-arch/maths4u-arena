import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {extremePercentsDeck} from "@/lib/public-s7-percentages-large-and-small-deck";

export const metadata:Metadata={
  title:extremePercentsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Zoom into a cell, combine whole grids and test rounded thirds. Use the correct base for totals and percentage increases.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={extremePercentsDeck}/>;
}
