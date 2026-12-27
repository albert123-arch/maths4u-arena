import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amVectorOperationsDeck} from "@/lib/public-am-vector-operations-deck";

export const metadata:Metadata={
  title:amVectorOperationsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Trace routes, combine signed arrows and solve for two multipliers by matching the components of a resultant.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amVectorOperationsDeck}/>;
}
