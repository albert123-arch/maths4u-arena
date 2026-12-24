import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {floorPlansDeck} from "@/lib/public-s7-maps-and-plans-deck";

export const metadata:Metadata={
  title:floorPlansDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Use a map key, convert between real and drawing lengths, turn furniture on a floor plan and recover a missing scale.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={floorPlansDeck}/>;
}
