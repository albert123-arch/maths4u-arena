import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SpaceLinesDeck} from "@/lib/public-fp1-lines-in-space-deck";

export const metadata:Metadata={
  title:fp1SpaceLinesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Build vector equations of lines, move two points independently and use all three coordinates to distinguish an intersection from skew lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SpaceLinesDeck}/>;
}
