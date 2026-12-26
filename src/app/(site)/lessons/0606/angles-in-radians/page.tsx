import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amRadiansDeck} from "@/lib/public-am-radians-deck";

export const metadata:Metadata={
  title:amRadiansDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Build a radian from an arc, drag a turn, match exact angles in degrees and radians and share a circle into sectors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amRadiansDeck}/>;
}
