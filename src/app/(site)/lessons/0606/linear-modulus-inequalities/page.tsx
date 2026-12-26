import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLinearBandsDeck} from "@/lib/public-am-linear-bands-deck";

export const metadata:Metadata={
  title:amLinearBandsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare a linear modulus with a level, a line or another modulus. Shade the solution, test inputs and decide which endpoints to include.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLinearBandsDeck}/>;
}
