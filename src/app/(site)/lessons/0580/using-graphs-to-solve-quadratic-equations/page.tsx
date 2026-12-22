import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {levelsDeck} from "@/lib/public-horizontal-levels-deck";

export const metadata:Metadata={
  title:levelsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Move a horizontal line across a parabola, read its roots and test graphical estimates to the nearest tenth.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={levelsDeck}/>;
}
