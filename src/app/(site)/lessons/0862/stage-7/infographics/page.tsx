import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {postersDeck} from "@/lib/public-s7-infographics-deck";

export const metadata:Metadata={
  title:postersDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Inspect fictional data posters, check units and picture scales, compare rates and redesign a misleading headline.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={postersDeck}/>;
}
