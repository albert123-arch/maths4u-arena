import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {estimationDeck} from "@/lib/public-estimation-deck";

export const metadata:Metadata={
  title:estimationDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Estimate calculations, choose convenient numbers, check a display and measure the effect of rounding.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={estimationDeck}/>;
}
