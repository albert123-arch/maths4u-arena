import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amRemaindersDeck} from "@/lib/public-am-remainders-deck";

export const metadata:Metadata={
  title:amRemaindersDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Discover why a substitution gives the remainder. Check exact fractional values, recover coefficients and predict a new remainder.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amRemaindersDeck}/>;
}
