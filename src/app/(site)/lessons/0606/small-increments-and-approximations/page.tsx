import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSmallIncrementsDeck} from "@/lib/public-am-small-increments-deck";

export const metadata:Metadata={
  title:amSmallIncrementsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use tangents to estimate changes in roots, reciprocals and functions near zero, then compare actual and predicted percentage changes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSmallIncrementsDeck}/>;
}
