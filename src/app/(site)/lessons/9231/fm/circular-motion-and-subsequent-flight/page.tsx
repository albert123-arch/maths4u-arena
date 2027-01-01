import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmFlightDeck} from "@/lib/public-fm-circular-motion-and-subsequent-flight-deck";

export const metadata:Metadata={
  title:fmFlightDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Transfer a tangent velocity to free flight from a rim, a dome, a cut string or a slack string. Follow the first later event.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmFlightDeck}/>;
}
