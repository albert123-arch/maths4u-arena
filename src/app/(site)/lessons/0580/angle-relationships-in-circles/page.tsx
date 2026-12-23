import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {circleAnglesDeck} from "@/lib/public-circle-angles-deck";

export const metadata:Metadata={
  title:circleAnglesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Follow a chord, compare opposite angles, test alternate segments and justify circle theorems in this interactive 0580 Core and Extended lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={circleAnglesDeck}/>;
}
