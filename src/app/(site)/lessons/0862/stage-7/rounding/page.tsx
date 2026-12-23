import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {roundingReadingsDeck} from "@/lib/public-s7-rounding-readings-deck";

export const metadata:Metadata={
  title:roundingReadingsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Round once to the requested decimal places, test the limits of displayed readings and share a bill exactly in cents.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={roundingReadingsDeck}/>;
}
