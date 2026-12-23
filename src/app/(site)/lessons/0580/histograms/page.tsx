import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {histogramsDeck} from "@/lib/public-histograms-deck";

export const metadata:Metadata={
  title:histogramsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Read grouped data, build histograms and estimate frequencies using the areas of bars in an interactive 60-minute lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={histogramsDeck}/>;
}
