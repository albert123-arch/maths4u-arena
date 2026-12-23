import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {expandingBracketsDeck} from "@/lib/public-s7-expanding-brackets-deck";

export const metadata:Metadata={
  title:expandingBracketsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Trace every product, audit an expansion with trial inputs and apply the distributive law to perimeters, areas and angles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={expandingBracketsDeck}/>;
}
