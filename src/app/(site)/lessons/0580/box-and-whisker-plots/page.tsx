import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {boxplotsDeck} from "@/lib/public-boxplots-deck";

export const metadata:Metadata={
  title:boxplotsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build five-number summaries on a linear scale and compare medians, interquartile ranges and service targets in interactive plots.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={boxplotsDeck}/>;
}
