import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rightTriangleRatiosDeck} from "@/lib/public-right-triangle-ratios-deck";

export const metadata:Metadata={
  title:rightTriangleRatiosDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore right triangles, rise and run, bearings and exact values with eleven interactive models and a guided 60-minute route for Cambridge IGCSE Mathematics 0580.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rightTriangleRatiosDeck}/>;
}
