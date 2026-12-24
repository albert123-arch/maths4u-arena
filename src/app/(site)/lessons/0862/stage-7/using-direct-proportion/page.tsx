import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {unitRatesDeck} from "@/lib/public-s7-using-direct-proportion-deck";

export const metadata:Metadata={
  title:unitRatesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Compare equal rates, scale a five-ingredient recipe, test a delivery fee and recover the scale of a map.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={unitRatesDeck}/>;
}
