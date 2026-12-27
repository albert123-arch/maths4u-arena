import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1TransformationsDeck} from "@/lib/public-p1-transformations-deck";

export const metadata:Metadata={
  title:p1TransformationsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Move key points on graphs, test translations, reflections and stretches in different orders and measure changes to sine and cosine waves.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1TransformationsDeck}/>;
}
