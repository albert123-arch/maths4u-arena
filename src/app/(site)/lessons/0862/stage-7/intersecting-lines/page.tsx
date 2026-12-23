import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {crossingLinesDeck} from "@/lib/public-s7-crossing-lines-deck";

export const metadata:Metadata={
  title:crossingLinesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Explore opposite and neighbouring angles, draw a network of transversals and fit rhombi around a point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={crossingLinesDeck}/>;
}
