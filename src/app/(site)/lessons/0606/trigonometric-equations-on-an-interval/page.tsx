import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amIntervalTrigDeck} from "@/lib/public-am-interval-trig-deck";

export const metadata:Metadata={
  title:amIntervalTrigDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Find every solution in degrees and radians, test interval endpoints and undo a change of angle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amIntervalTrigDeck}/>;
}
