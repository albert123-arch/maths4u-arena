import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCircleConditionsDeck} from "@/lib/public-am-circle-conditions-deck";

export const metadata:Metadata={
  title:amCircleConditionsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Find a circle from a known centre, a diameter or three points. Move perpendicular bisectors and investigate when two centres, one centre or none are possible.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCircleConditionsDeck}/>;
}
