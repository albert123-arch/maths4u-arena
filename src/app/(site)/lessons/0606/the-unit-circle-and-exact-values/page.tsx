import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amUnitCircleDeck} from "@/lib/public-am-unit-circle-deck";

export const metadata:Metadata={
  title:amUnitCircleDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Explore directed angles, build exact triangles and use unit-circle projections to find all six trigonometric ratios in a 60-minute lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amUnitCircleDeck}/>;
}
