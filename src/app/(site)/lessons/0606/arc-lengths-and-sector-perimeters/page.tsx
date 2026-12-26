import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amArcLengthsDeck} from "@/lib/public-am-arc-lengths-deck";

export const metadata:Metadata={
  title:amArcLengthsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Derive the radian arc formula, solve inverse problems and trace the boundaries of sectors and circular bands.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amArcLengthsDeck}/>;
}
